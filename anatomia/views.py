from django.shortcuts import render, redirect
from django.contrib.auth import login as auth_login, logout as auth_logout
from django.contrib.auth.forms import AuthenticationForm
from django.contrib.auth.decorators import login_required


def inicio(request):
    return render(request, 'anatomia/inicio.html')


def login_view(request):
    if request.user.is_authenticated:
        return redirect('/estudio/')

    next_url = request.GET.get('next') or request.POST.get('next') or '/estudio/'
    form = AuthenticationForm(request, data=request.POST or None)

    if request.method == 'POST':
        if form.is_valid():
            auth_login(request, form.get_user())
            return redirect(next_url)

    return render(
        request,
        'anatomia/login.html',
        {
            'form': form,
            'next': next_url,
        }
    )


def logout_view(request):
    auth_logout(request)
    return redirect('/login/')


@login_required(login_url='/login/')
def estudio(request):
    return render(request, 'anatomia/estudio.html')


@login_required(login_url='/login/')
def atlas3d(request):
    return render(request, 'anatomia/atlas3d.html')


@login_required(login_url='/login/')
def quiz(request):
    return render(request, 'anatomia/quiz.html')