from django.shortcuts import render

# Create your views here.
def home(request):
    context = {"Home" : "Success"}
    return render(request, 'index.html')

