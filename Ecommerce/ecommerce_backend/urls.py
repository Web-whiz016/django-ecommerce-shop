from django.contrib import admin
from django.urls import path
from store import views  # <-- Crucial line to import your app views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', views.home, name='home'),
    path('login/', views.login_view, name='login'),
    path('register/', views.register_view, name='register'),
    path('cart/', views.cart_view, name='cart'),
    path('product/<int:product_id>/', views.product_detail_view, name='product_detail'),
]