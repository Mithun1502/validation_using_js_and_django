from django import forms
from django.contrib.auth.models import User
import re


class SignUpForm(forms.Form):

    username = forms.CharField(max_length=50)

    mobile = forms.CharField(max_length=10)

    email = forms.EmailField()

    password = forms.CharField(widget=forms.PasswordInput)

    confirm_password = forms.CharField(widget=forms.PasswordInput)

    def clean_username(self):

        username = self.cleaned_data["username"].strip()

        if not re.fullmatch(r"[A-Za-z]+", username):
            raise forms.ValidationError(
                "Username should contain only letters"
            )

        if " " in username:
            raise forms.ValidationError(
                "Spaces should not come!"
            )

        if len(username) < 3:
            raise forms.ValidationError(
                "Username must be at least 3 characters."
            )

        if User.objects.filter(username__iexact=username).exists():
            raise forms.ValidationError(
                "Username already exists."
            )

        return username
    def clean_mobile(self):

        mobile = self.cleaned_data["mobile"]

        if not re.fullmatch(r"[6-9]\d{9}", mobile):
            raise forms.ValidationError("Enter a valid 10 digit mobile number.")

        return mobile

    def clean_email(self):

        email = self.cleaned_data["email"]

        if User.objects.filter(email=email).exists():
            raise forms.ValidationError("Email already exists.")

        return email

    def clean(self):

        cleaned_data = super().clean()

        password = cleaned_data.get("password")
        confirm_password = cleaned_data.get("confirm_password")

        if password and confirm_password:

            if password != confirm_password:

                raise forms.ValidationError("Passwords do not match.")

        if password:

            if len(password) < 8:
                raise forms.ValidationError("Password must be at least 8 characters.")

        return cleaned_data


class SignInForm(forms.Form):

    username = forms.CharField(max_length=50)

    password = forms.CharField(widget=forms.PasswordInput)
