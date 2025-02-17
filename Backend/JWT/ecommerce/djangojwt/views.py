from django.shortcuts import render

# Create your views here.
from django.contrib.auth.models import User
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.permissions import IsAuthenticated

from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.models import User
from .serializers import LoginSerializer, RegisterSerializer
from rest_framework.permissions import AllowAny

# Signup API: Register a new user
@api_view(['POST'])
@permission_classes([AllowAny])
def signup(request):
    if request.method == 'POST':
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            return Response({
                'message': 'User created successfully',
                'user': serializer.data
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# Login API: Authenticate user and issue JWT tokens
@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    if request.method == 'POST':
        # Deserialize the login data
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            username = serializer.validated_data['username']
            password = serializer.validated_data['password']
            
            # Try to find the user
            try:
                user = User.objects.get(username=username)
                if user.check_password(password):
                    # If password is correct, generate JWT token
                    refresh = RefreshToken.for_user(user)
                    access = str(refresh.access_token)

                    # Send both tokens (access and refresh) in the response
                    return Response({
                        'message': 'Login successful',
                        'access': access,
                        'refresh': str(refresh)
                    }, status=status.HTTP_200_OK)
                else:
                    return Response({'error': 'Invalid credentials'}, status=status.HTTP_400_BAD_REQUEST)
            except User.DoesNotExist:
                return Response({'error': 'User not found'}, status=status.HTTP_400_BAD_REQUEST)

        # Return errors if serializer is not valid
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



# Home page view
@api_view(['GET'])
def home(request):
    # Ensure the user is authenticated with a valid access token
    if request.user.is_authenticated:
        return Response(
            {'message': 'Welcome to the Home Page! You are authenticated successfully.'},
            status=status.HTTP_200_OK
        )
    else:
        return Response(
            {'error': 'You need to login to access this page.'},
            status=status.HTTP_401_UNAUTHORIZED
        )