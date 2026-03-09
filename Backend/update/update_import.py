import csv
from .models import Update, UpdateLink, UpdateImage, UpdateVideo
from io import TextIOWrapper

class UpdateImport:
    def __init__(self, csv_file):
        self.csv_file=csv_file

    def import_updates(self):
        csv_file_wrapper = TextIOWrapper(self.csv_file.file)
        with csv_file_wrapper as csv_file:
            Update.objects.all().delete()
            csv_reader = csv.DictReader(csv_file)
            for row in csv_reader:
                update=Update(
                    id=int(row['id']),
                    date=row['date'],
                    description=row['description'],
                )
                update.save()

                if row['links']:
                    links_list = row['links'].split('; ')
                    for link in links_list:
                        if UpdateLink.objects.filter(link=link).exists():
                            update.links.add(UpdateLink.objects.filter(link=link).first())
                        else:   
                            update.links.create(link=link)
                if not row['links']: update.links.clear()
                
                if row['images']:
                    images_list = row['images'].split('; ')
                    for image_filepath in images_list:
                        if UpdateImage.objects.filter(image=image_filepath).exists():
                            update.images.add(UpdateImage.objects.filter(image=image_filepath).first())
                        else:
                            update.images.create(image="Image file missing")
                if not row['images']: update.images.clear()

                if row['videos']:
                    videos_list = row['videos'].split('; ')
                    for video_filepath in videos_list:
                        if UpdateVideo.objects.filter(video=video_filepath).exists():
                            update.videos.add(UpdateVideo.objects.filter(video=video_filepath).first())
                        else:   
                            update.videos.create(video="Video file missing")
                if not row['videos']: update.videos.clear()

                update.save()