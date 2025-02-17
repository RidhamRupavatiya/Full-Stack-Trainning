from rest_framework import serializers
from cart.models import Cart
from products.serializers import ProductSerializer

class CartSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    quantity = serializers.IntegerField(min_value=1)  # Ensure quantity is at least 1

    class Meta:
        model = Cart
        fields = ['id', 'user', 'product', 'quantity', 'added_at']