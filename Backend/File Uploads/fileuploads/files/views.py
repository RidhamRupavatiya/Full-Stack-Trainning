from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from .forms import UploadFileForm

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .forms import UploadFileForm

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import UploadedFile
from .forms import UploadFileForm

@csrf_exempt
def upload_file(request):
    if request.method == 'POST':
        form = UploadFileForm(request.POST, request.FILES)
        print(form)
        if form.is_valid():
            file_instance = form.save()
            return JsonResponse({
                'message': 'File uploaded successfully',
                'file_url': file_instance.file.url,
                'uploaded_at': file_instance.uploaded_at.strftime("%Y-%m-%d %H:%M:%S")  # Convert timestamp
            }, status=201)  # ✅ Returns file URL and timestamp
        else:
            return JsonResponse({'error': form.errors}, status=400)

    return JsonResponse({'error': 'Invalid request'}, status=400)

