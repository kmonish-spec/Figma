from django.shortcuts import render

def home(request):
    return render(request, 'events/index.html')

def login(request):
    return render(request, 'events/login.html')