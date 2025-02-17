from rest_framework import serializers
from .models import Order
from cart.models import Cart
from cart.serializers import CartSerializer  # Assuming you have a serializer for the Cart model

class OrderedSerializer(serializers.ModelSerializer):
    cart = CartSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'user', 'cart', 'address', 'order_date']
        read_only_fields = ['order_date']