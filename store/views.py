from django.shortcuts import render

def home(request):
    return render(request, 'index.html')

def login_view(request):
    return render(request, 'login.html')

def register_view(request):
    return render(request, 'register.html')

def cart_view(request):
    return render(request, 'cart.html')

def product_detail_view(request, product_id):
    return render(request, 'product-detail.html')