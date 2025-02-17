from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from products.models import Product
from .models import Cart
from .serializers import CartSerializer
from rest_framework.permissions import IsAuthenticated

# add to cart
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def AddUserCartView(request):
    product_id = request.data.get('product_id')
    quantity = request.data.get('quantity', 1)  # Default quantity is 1

    if not product_id:
        return Response({'error': 'Product ID is required'}, status=status.HTTP_400_BAD_REQUEST)

    if quantity < 1:
        return Response({'error': 'Quantity must be at least 1'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        product = Product.objects.get(id=product_id)
        # Check if user already added the product
        user_product, created = Cart.objects.get_or_create(user=request.user, product=product)


        if not created:
            # Update quantity if product already exists
            user_product.quantity += quantity
            user_product.save()
            serializer = CartSerializer(user_product)  # Serialize updated data
            return Response({
                'message': f'Updated quantity to {user_product.quantity}',
                'updated_product': serializer.data  # Send updated product data
            }, status=status.HTTP_200_OK)

        else:
            # Serialize new user product
            user_product.quantity = quantity
            user_product.save()
            serializer = CartSerializer(user_product)
            return Response(serializer.data, status=status.HTTP_201_CREATED)

    except Product.DoesNotExist:
        return Response({'error': 'Product not found'}, status=status.HTTP_404_NOT_FOUND)


# Get Cart Items (View Cart)
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_cart(request):
    user = request.user
    cart_items = Cart.objects.filter(user=user)
    serializer = CartSerializer(cart_items, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


# Remove from cart
@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def remove_from_cart(request, cart_id):
    user = request.user
    try:
        cart_item = Cart.objects.get(id=cart_id, user=user)
        cart_item.delete()
        return Response({"message": "Removed from cart"})
    except Cart.DoesNotExist:
        return Response({"error": "Item not found in cart"}, status=404)


# Update Cart Item Quantity
@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_cart(request, cart_id):
    user = request.user
    try:
        cart_id = int(cart_id)
        cart_item = Cart.objects.get(id=cart_id, user=user)
        action = request.data.get('action')  # Expect "increase" or "decrease"

        if action == "increase":
            cart_item.quantity += 1  # Increment quantity
        elif action == "decrease":
            if cart_item.quantity > 1:
                cart_item.quantity -= 1  # Decrement quantity (but not below 1)
            else:
                return Response({'error': 'Quantity cannot be less than 1'}, status=status.HTTP_400_BAD_REQUEST)
        else:
            return Response({'error': 'Invalid action. Use "increase" or "decrease"'}, status=status.HTTP_400_BAD_REQUEST)

        cart_item.save()
        serializer = CartSerializer(cart_item)

        return Response({
            'message': 'Cart item updated',
            'cart_item': serializer.data
        }, status=status.HTTP_200_OK)

    except Cart.DoesNotExist:
        return Response({'error': 'Cart item not found'}, status=status.HTTP_404_NOT_FOUND)