from django.urls import path
from .views import AddUserCartView, get_cart, update_cart, remove_from_cart

urlpatterns = [
    path('add-product/', AddUserCartView, name='add-product'),
    path('all/', get_cart, name='cart-view'),
    path('update/<int:cart_id>/', update_cart, name='cart-update'),
    path('remove/<int:cart_id>/', remove_from_cart, name='cart-remove'),
]