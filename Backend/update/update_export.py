import csv
from .models import Update

class UpdateExport:
    def __init__(self, csv_file_path):
        self.csv_file_path=csv_file_path

    def export_updates(self):
        updates = Update.objects.all()
        with open(self.csv_file_path, 'w', newline='', encoding='utf-8') as csv_file:
            fieldnames = ['id', 'date', 'description', 'links', 'images', 'videos']
            csv_writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            csv_writer.writeheader()
            for update in updates:

                link_list = '; '.join([link.link for link in update.links.all()])
                image_list = '; '.join([str(image.image) for image in update.images.all()])
                video_list = '; '.join([str(video.video) for video in update.videos.all()])

                csv_writer.writerow({
                    'id': update.id,
                    'date': update.date,
                    'description': update.description,
                    'links':link_list,
                    'images': image_list,
                    'videos': video_list
                })