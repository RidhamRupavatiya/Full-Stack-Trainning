from django.shortcuts import render
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from .models import Order
from cart.models import Cart
from .serializers import OrderedSerializer

# Create your views here.
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_orders(request):
    user = request.user
    orders = Order.objects.filter(user=user)
    serializer = OrderedSerializer(orders, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def place_order(request):
    """Place an order for all cart items and clear the cart."""
    user = request.user
    address = request.data.get('address')

    if not address:
        return Response({'error': 'Address is required.'}, status=status.HTTP_400_BAD_REQUEST)

    # Get all cart items for the user
    cart_items = Cart.objects.filter(user=user)

    if not cart_items.exists():
        return Response({'error': 'Cart is empty.'}, status=status.HTTP_400_BAD_REQUEST)

    print(f"Cart items found: {cart_items}")

    order = Order.objects.create(user=user, address=address)

    # Assign the cart items to the order (IMPORTANT)
    order.cart.set(cart_items)  # ✅ This is necessary to link carts to order

    # Debugging: Check if order is linked to cart items
    print(f"Order created: {order.id} with carts: {order.cart.all()}")  # ✅ Check if carts are assigned

    # Serialize the order
    serializer = OrderedSerializer(order)

    # Remove all items from the cart after ordering
    # cart_items.delete()

    return Response(serializer.data, status=status.HTTP_201_CREATED)



@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def change_order_details(request, order_id):
    """Update an existing order's address."""
    try:
        order = Order.objects.get(id=order_id, user=request.user)
    except Order.DoesNotExist:
        return Response({'error': 'Order not found.'}, status=status.HTTP_404_NOT_FOUND)

    new_address = request.data.get('address')
    if new_address:
        order.address = new_address
        order.save()
        serializer = OrderedSerializer(order, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    
    return Response({'error': 'No new address provided.'}, status=status.HTTP_400_BAD_REQUEST)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def cancel_order(request, order_id):
    """Cancel (delete) an order."""
    try:
        order = Order.objects.get(id=order_id, user=request.user)
        order.delete()
        return Response({'message': 'Order canceled successfully.'}, status=status.HTTP_200_OK)
    except Order.DoesNotExist:
        return Response({'error': 'Order not found.'}, status=status.HTTP_404_NOT_FOUND)