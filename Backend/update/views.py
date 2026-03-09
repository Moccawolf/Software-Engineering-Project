from django.shortcuts import render
from rest_framework import viewsets
from .serializers import UpdateSerializer, UpdateLinkSerializer, UpdateImageSerializer, UpdateVideoSerializer
from .models import Update, UpdateLink, UpdateImage, UpdateVideo
from django.http import JsonResponse, FileResponse
from datetime import datetime

# Create your views here.

class UpdateView(viewsets.ModelViewSet):
    serializer_class = UpdateSerializer
    queryset = Update.objects.all()

class UpdateLinkView(viewsets.ModelViewSet):
    serializer_class = UpdateLinkSerializer
    queryset = UpdateLink.objects.all()

class UpdateImageView(viewsets.ModelViewSet):
    serializer_class = UpdateImageSerializer
    queryset = UpdateImage.objects.all()

class UpdateVideoView(viewsets.ModelViewSet):
    serializer_class = UpdateVideoSerializer
    queryset = UpdateVideo.objects.all()

# Custom function to handle forms with multiple links, images or videos
def handle_form_data(request):
    if request.method == 'POST':
        
        if request.POST.get('_method') == 'PUT': #This is for editing updates through frontend
            editedupdate = Update.objects.get(id=request.POST.get('id'))
            editedupdate.date = request.POST.get('date')
            editedupdate.description = request.POST.get('description')
            link_ids = request.POST.get('links')
            image_ids = request.POST.get('images')
            video_ids = request.POST.get('videos')
            if link_ids:
                link_id_list = link_ids.split(',')
                int_link_ids = [int(id) for id in link_id_list if id.isdigit()]
                str_link_ids = [id for id in link_id_list if not id.isdigit()]
                link_instances = UpdateLink.objects.filter(id__in=int_link_ids)
                editedupdate.links.set(link_instances)
                for string in str_link_ids:
                    if UpdateLink.objects.filter(link=string).exists():
                            editedupdate.links.add(UpdateLink.objects.filter(link=string).first())
                    else:   
                        editedupdate.links.create(link=string)
            else:
                editedupdate.links.clear()

            if image_ids:
                image_id_list = map(int, image_ids.split(','))
                image_instances = UpdateImage.objects.filter(id__in=image_id_list)
                editedupdate.images.set(image_instances)
            else:
                editedupdate.images.clear()

            if video_ids:
                video_id_list = map(int, video_ids.split(','))
                video_instances = UpdateVideo.objects.filter(id__in=video_id_list)
                editedupdate.videos.set(video_instances)
            else:
                editedupdate.videos.clear()

            editedupdate.save()

            if 'newimages' in request.FILES:
                new_images_list = request.FILES.getlist('newimages')
                for image_file in new_images_list:
                    update_image_instance = UpdateImage.objects.create(image=image_file)
                    editedupdate.images.add(update_image_instance)
            
            if 'newvideos' in request.FILES:
                new_videos_list = request.FILES.getlist('newvideos')
                for video_file in new_videos_list:
                    update_video_instance = UpdateVideo.objects.create(video=video_file)
                    editedupdate.videos.add(update_video_instance)

            return JsonResponse({'message': 'Update edited successfully'})

        #Actual post for creating updates through frontend
        else:
            date = request.POST.get('date')
            description = request.POST.get('description')
            links = request.POST.get('links')
            update_instance = Update.objects.create(date=date, description=description)
            if links:
                links_list = links.split(',')
                for link in links_list:
                    if UpdateLink.objects.filter(link=link).exists():
                        update_instance.links.add(UpdateLink.objects.filter(link=link).first())
                    else:   
                        update_instance.links.create(link=link)

            if 'images' in request.FILES:
                images_list = request.FILES.getlist('images')
                for image_file in images_list:
                    update_image_instance = UpdateImage.objects.create(image=image_file)
                    update_instance.images.add(update_image_instance)

            if 'videos' in request.FILES:
                videos_list = request.FILES.getlist('videos')
                for video_file in videos_list:
                    update_video_instance = UpdateVideo.objects.create(video=video_file)
                    update_instance.videos.add(update_video_instance)

            return JsonResponse({'message': 'Update created successfully'})
    return JsonResponse({'error': 'Invalid request method'}, status=400)

def call_export_script(request):
    from .update_export import UpdateExport
    current_datetime=datetime.now().strftime("%Y-%m-%d-%H-%M-%S")
    filename=f"update_data_{current_datetime}.csv"
    filepath=f"media/data/{filename}"
    result = UpdateExport(filepath).export_updates()
    response = FileResponse(open(filepath, 'rb'))
    response['Content-Disposition'] = f'attachment; filename="{filename}"'
    return response

def call_import_script(request):
    from .update_import import UpdateImport
    file = request.FILES.get('file')
    result = UpdateImport(file).import_updates()
    return JsonResponse({'items imported succesfully':result}, safe=False)