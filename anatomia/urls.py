from django.urls import path
from .views import inicio, login_view, logout_view, estudio, atlas3d, quiz

urlpatterns = [
    path('', inicio, name='inicio'),
    path('login/', login_view, name='login'),
    path('logout/', logout_view, name='logout'),
    path('estudio/', estudio, name='estudio'),
    path('atlas3d/', atlas3d, name='atlas3d'),
    path('quiz/', quiz, name='quiz'),
]