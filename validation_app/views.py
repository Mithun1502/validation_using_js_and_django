from django.shortcuts import render, redirect
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from .forms import SignUpForm, SignInForm
from .models import UserProfile


def signup_view(request):

    form = SignUpForm()

    if request.method == "POST":

        form = SignUpForm(request.POST)

        if form.is_valid():

            username = form.cleaned_data["username"]
            mobile = form.cleaned_data["mobile"]
            email = form.cleaned_data["email"]
            password = form.cleaned_data["password"]

            user = User.objects.create_user(
                username=username, email=email, password=password
            )

            UserProfile.objects.create(user=user, mobile=mobile)

            messages.success(request,"User Created!")

            return redirect("signin")

    return render(request, "signup.html", {"form": form})


def signin_view(request):

    if request.method == "POST":

        username = request.POST.get("username")
        password = request.POST.get("password")

        if not User.objects.filter(username=username).exists():

            messages.error(request, "User doesn't exist")
            return redirect("signin")

        user = authenticate(request, username=username, password=password)

        if user is None:

            messages.error(request, "Invalid username or password")
            return redirect("signin")

        login(request, user)

        messages.success(request, f"Welcome {user.username}")

        return redirect("welcome")

    return render(request, "signin.html")


@login_required(login_url="signin")
def welcome_view(request):

    profile = UserProfile.objects.get(user=request.user)

    context = {"profile": profile}

    return render(request, "welcome.html", context)


def logout_view(request):

    logout(request)

    return redirect("signin")


def welcome(request):
    return render(request, "welcome.html")
