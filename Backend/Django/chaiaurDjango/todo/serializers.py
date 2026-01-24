from rest_framework import serializers

from .models import Todo

class TodoSerializer(serializers.ModelSerializer):
    class Meta:
        model=Todo
        fields = ['id', 'title', 'completed', 'user']
        read_only_fields = ['user']  # Ensure 'user' is not required in requests