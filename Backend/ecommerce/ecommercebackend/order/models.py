from django.db import models
from django.contrib.auth.models import User
from products.models import Product
from cart.models import Cart

class Order(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    cart = models.ManyToManyField(Cart)  # Assuming Cart holds multiple products
    address = models.CharField(max_length=500)
    order_date = models.DateTimeField(auto_now_add=True)  # Track when the order was placed

    class Meta:
        ordering = ['order_date']

    def __str__(self):
        return f"Order by {self.user.username} on {self.order_date}"