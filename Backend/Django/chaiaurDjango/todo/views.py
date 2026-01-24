from django.shortcuts import render
from rest_framework.decorators import api_view
from .models import Todo
from .serializers import TodoSerializer
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Q
from django.core.paginator import Paginator, EmptyPage, PageNotAnInteger

# for authentication using todo
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.http import JsonResponse

# Create your views here.
def todos(request):
    return render(request, 'todo/todo.html')

# @api_view(['GET'])
# @permission_classes([IsAuthenticated])
# def list_todos(request):
#     if not request.user.is_authenticated:
#         return Response({"error": "Authentication required"}, status=401)

#     todos = Todo.objects.filter(user=request.user)
#     serializer = TodoSerializer(todos, many=True)
#     return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def list_todos(request):
    query = request.GET.get('search', '')  # Get search keyword
    page = request.GET.get('page', 1)      # Get page number

    # Filter todos based on search query (search in 'title' and 'completed' fields)
    todos = Todo.objects.filter(user=request.user).filter(
        Q(title__icontains=query) | Q(completed__icontains=query)
    ).order_by('-id')

    # Pagination
    paginator = Paginator(todos, 5)  # Show 5 todos per page
    try:
        todos = paginator.page(page)
    except PageNotAnInteger:
        todos = paginator.page(1)
    except EmptyPage:
        todos = paginator.page(paginator.num_pages)

    # Return JSON response
    data = {
        "todos": list(todos.object_list.values()),  # Convert queryset to list
        "page": todos.number,
        "total_pages": paginator.num_pages
    }
    return JsonResponse(data, safe=False)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_todo(request):
    serializer = TodoSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save(user=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def edit_todo(request, pk):
    
    try:
        todo = Todo.objects.get(pk=pk, user=request.user)
    except todo.DoesNotExist:
        return Response({"error": "Todo not found or not authorized"}, status=status.HTTP_404_NOT_FOUND)

    if 'completed' in request.data:
        todo.completed = request.data['completed']

    if 'title' in request.data:
        todo.title = request.data['title']

    todo.save()
    serializer = TodoSerializer(todo)
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_tode(request, pk):
    try:
        todo = Todo.objects.get(pk=pk, user=request.user) 
    except Todo.DoesNotExist:
        return Response({"error": "Todo not found or not authorized"}, status=status.HTTP_404_NOT_FOUND)
    todo.delete()
    return Response({"message": "Todo deleted successfully"}, status=status.HTTP_204_NO_CONTENT)