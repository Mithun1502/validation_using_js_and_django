from django.urls import path
from .views import *

urlpatterns = [

    path(
        "",
        signup_view,
        name="signup"
    ),

    path(
        "signin/",
        signin_view,
        name="signin"
    ),

    path(
        "welcome/",
        welcome_view,
        name="welcome"
    ),

    path(
        "logout/",
        logout_view,
        name="logout"
    ),

]