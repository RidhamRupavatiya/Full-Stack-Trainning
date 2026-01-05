const express = require("express");
const xmlrpc = require("xmlrpc");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

const ODOO_URL = "localhost";
const ODOO_PORT = 8070;
const DB_NAME = "admin";
const USERNAME = "ridham.micra@gmail.com";
const PASSWORD = "admin";

// Authenticate User
// app.get("/api/authenticate", (req, res) => {
//   const client = xmlrpc.createClient({ host: ODOO_URL, port: ODOO_PORT, path: "/xmlrpc/2/common" });

//   client.methodCall("authenticate", [DB_NAME, USERNAME, PASSWORD, {}], (error, uid) => {
//     if (error) {
//       return res.status(500).json({ error: error.message });
//     }
//     res.json({ uid });
//   });
// });


// Fetch Partners
// app.get("/api/partners", (req, res) => {
//   const uid = req.query.uid;
//   if (!uid) return res.status(400).json({ error: "Missing UID" });

//   const objectClient = xmlrpc.createClient({ host: ODOO_URL, port: ODOO_PORT, path: "/xmlrpc/2/object" });

//   objectClient.methodCall(
    //     "execute_kw",
//     [DB_NAME, uid, PASSWORD, "res.partner", "search_read", [[], ["id", "name"]]],
//     (error, partners) => {
//       if (error) {
//         return res.status(500).json({ error: error.message });
//       }
//       res.json({ partners });
//     }
//   );
// });

// Create XML-RPC client
const common = xmlrpc.createClient({ host: ODOO_URL, port: ODOO_PORT, path: "/xmlrpc/2/common" });
const models = xmlrpc.createClient({ host: ODOO_URL, port: ODOO_PORT, path: "/xmlrpc/2/object" });


// Authenticate with Odoo
common.methodCall("authenticate", [DB_NAME, USERNAME, PASSWORD, {}], (err, uid) => {
    if (err || !uid) {
        console.error("Odoo Authentication Failed!", err);
        return;
    }
    console.log("✅ Connected to Odoo! User ID:", uid);

  // **🔹 API to create CRM lead**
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
            return res.json({ error: "Failed to create CRM lead", details: err });
          }
          console.log("✅ CRM Lead created:", leadId);
          res.json({ success: true, lead_id: leadId });
        }
      );
    }
  });

  app.listen(3001, () => {
    console.log("🚀 Server running on http://localhost:3001");
  });
});

// Start the server
// app.listen(3001, () => console.log("Backend running on port 3001"));