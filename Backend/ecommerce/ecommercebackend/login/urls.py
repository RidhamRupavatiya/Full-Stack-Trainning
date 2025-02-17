from django.urls import path
from .views import login, signup
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
)

urlpatterns = [
    path('login/', login),
    path('signup/', signup),
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
]