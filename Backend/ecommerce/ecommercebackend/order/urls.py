from django.urls import path
from .views import get_orders, place_order, cancel_order, change_order_details

urlpatterns = [
    path('all/', get_orders, name='order-view'),
    path('place-order/', place_order, name='place-order'),
    path('change/<int:order_id>/', change_order_details, name='order-change'),
    path('cancel/<int:order_id>/', cancel_order, name='order-cancel'),
]