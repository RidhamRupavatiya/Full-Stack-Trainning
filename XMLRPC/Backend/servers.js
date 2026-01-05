// Import necessary modules
const express = require('express');
const xmlrpc = require('xmlrpc');
const bodyParser = require("body-parser");
const cors = require("cors");
const nodemailer = require('nodemailer');
const cron = require('node-cron');


// Odoo credentials and server info
const ODOO_URL = 'localhost';
const ODOO_PORT = 8070;
const DB_NAME = 'admin';
const USERNAME = 'ridham.micra@gmail.com';
const PASSWORD = 'admin';

// Initialize express app
const app = express();
app.use(express.json()); // Middleware to parse JSON requests


// Enable CORS for all origins or a specific origin (e.g., your frontend)
app.use(cors({ origin: "http://localhost:5173" }));  // Allow requests from React frontend

// Parse JSON bodies
app.use(bodyParser.json());

// Initialize XML-RPC clients
const common = xmlrpc.createClient({ host: ODOO_URL, port: ODOO_PORT, path: "/xmlrpc/2/common" });
const models = xmlrpc.createClient({ host: ODOO_URL, port: ODOO_PORT, path: "/xmlrpc/2/object" });

// Nodemailer setup for sending email
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "ridham.micra@gmail.com",
      pass: "micra@1234",
    },
  });  

// Authenticate with Odoo
common.methodCall("authenticate", [DB_NAME, USERNAME, PASSWORD, {}], (err, uid) => {
  if (err || !uid) {
    console.error("Odoo Authentication Failed!", err);
    return;
  }
  console.log("✅ Connected to Odoo! User ID:", uid);

  // API to create CRM lead
  app.post("/create_crm_lead", (req, res) => {
    const { name, email, phone, company_name } = req.body;

    // Step 1: Check if Customer Exists
    models.methodCall(
      "execute_kw",
      [DB_NAME, uid, PASSWORD, "res.partner", "search", [[["email", "=", email]]]],
      (err, customerIds) => {
        if (err) {
          console.error("Customer search failed:", err);
          return res.json({ error: "Customer search failed", details: err });
        }

        if (customerIds.length > 0) {
          console.log("✅ Customer found:", customerIds[0]);
          createLead(customerIds[0]); // Proceed to create lead
        } else {
          console.log("🔹 Customer not found, creating new customer...");
          createCustomer(); // Proceed to create customer
        }
      }
    );

    // Step 2: Create Customer (if not exist)
    function createCustomer() {
      models.methodCall(
        "execute_kw",
        [
          DB_NAME,
          uid,
          PASSWORD,
          "res.partner",
          "create",
          [
            {
              name: name,
              email: email,
              phone: phone,
              company_name: company_name,
              customer_rank: 1, // Mark as a customer
            },
          ],
        ],
        (err, customerId) => {
          if (err) {
            console.error("Failed to create customer:", err);
            return res.json({ error: "Failed to create customer", details: err });
          }
          console.log("✅ New customer created:", customerId);
          createLead(customerId); // Proceed to create lead
        }
      );
    }

    // Step 3: Create CRM Lead
    function createLead(customerId) {
        models.methodCall(
          "execute_kw",
          [
            DB_NAME,
            uid,
            PASSWORD,
            "crm.lead",
            "create",
            [
              {
                name: `Lead for ${name}`,
                partner_id: customerId,
                contact_name: name,
                email_from: email,
                phone: phone,
              },
            ],
          ],
          (err, leadId) => {
            if (err) {
              console.error("Failed to create CRM lead:", err); // Log the error
              return res.json({ error: "Failed to create CRM lead", details: err });
            }
            console.log("✅ CRM Lead created:", leadId);
            res.json({ success: true, lead_id: leadId });
          }
        );
      }
    });

// Endpoint to fetch CRM leads
app.get("/fetch_crm_leads", (req, res) => {
    models.methodCall(
      "execute_kw",
      [
        DB_NAME,
        uid,
        PASSWORD,
        "crm.lead",
        "search_read", // This method will search and read the data
        [[], ["name", "email_from", "phone", "partner_id"]], // Columns to fetch
      ],
      (err, leads) => {
        if (err) {
          console.error("Error fetching CRM leads:", err);
          return res.json({ error: "Failed to fetch CRM leads", details: err });
        }
        console.log("✅ Fetched CRM leads:", leads);
        res.json({ success: true, leads: leads });
      }
    );
  });



  /// for mail sending
  // Authenticate to Odoo
function authenticate() {
    return new Promise((resolve, reject) => {
      common.methodCall(
        "authenticate",
        [DB_NAME, USERNAME, PASSWORD, {}],
        (err, uid) => {
          if (err || !uid) {
            reject("Odoo Authentication Failed");
          } else {
            resolve(uid);
          }
        }
      );
    });
  }

  // Function to check leads with no activity in the last 5 days
async function checkInactiveLeads() {
    const uid = await authenticate();
    // const fiveDaysAgo = new Date();
    // fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);

    const fiveMinutesAgo = new Date();
    fiveMinutesAgo.setMinutes(fiveMinutesAgo.getMinutes() - 5);  // Set time 5 minutes ago
  
    // Search for leads with last activity older than 5 days
    models.methodCall(
      "execute_kw",
      [
        DB_NAME,
        uid,
        PASSWORD,
        "crm.lead",
        "search",
        [
          [
            ["date_last_activity", "<", fiveMinutesAgo.toISOString()],
            ["active", "=", true],
          ],
        ],
      ],
      (err, leadIds) => {
        if (err || !leadIds.length) {
          console.log("No leads need follow-up.");
        } else {
          leadIds.forEach((leadId) => {
            // Get lead details
            models.methodCall(
              "execute_kw",
              [
                DB_NAME,
                uid,
                PASSWORD,
                "crm.lead",
                "read",
                [leadId],
              ],
              (err, lead) => {
                if (err) {
                  console.error("Error fetching lead:", err);
                } else {
                  // Send email to salesperson
                  sendFollowUpEmail(lead);
                }
              }
            );
          });
        }
      }
    );
  }


  // Send email notification to salesperson
function sendFollowUpEmail(lead) {
  const mailOptions = {
    from: "ridham.micra@gmail.com",
    to: lead.user_id[1], // Assuming the user_id contains the salesperson's email
    subject: `Follow-up Reminder: Lead ${lead.name} needs attention`,
    text: `Hello ${lead.user_id[1]},\n\nThe lead ${lead.name} has not had any activity for more than 5 days. Please follow up with them as soon as possible.\n\nBest regards,\nYour CRM System`,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error("Error sending email:", error);
    } else {
      console.log("Email sent to salesperson:", info.response);
    }
  });
}

// Cron job to check leads every day at 8 AM
cron.schedule("0 8 * * *", async () => {
  console.log("Checking for inactive leads...");
  try {
    await checkInactiveLeads();
  } catch (error) {
    console.error("Error checking for inactive leads:", error);
  }
});


  // Start the Express server
  app.listen(3001, () => {
    console.log("🚀 Server running on http://localhost:3001");
  });
});