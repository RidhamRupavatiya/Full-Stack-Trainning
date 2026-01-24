from django.urls import path
from . import views
from .views import list_todos, add_todo, edit_todo, delete_tode

urlpatterns = [
    path('', views.todos, name='api'),
    path('todos/', list_todos),
    path('todos/add', add_todo),
    path('todos/edit/<int:pk>', edit_todo),
    path('todos/delete/<int:pk>', delete_tode),
]