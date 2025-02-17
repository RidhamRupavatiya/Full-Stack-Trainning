from django.urls import path
from .views import all_product, create_product, update_product, delete_product, product_by_id

urlpatterns = [
    path('all/', all_product),
    path('<int:pk>/', product_by_id),
    path('add/', create_product),
    path('update/<int:pk>/', update_product),
    path('delete/<int:pk>/', delete_product),
]