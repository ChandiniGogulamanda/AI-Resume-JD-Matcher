from rest_framework import serializers

class FileUploadSerializer(serializers.Serializer):
    resume = serializers.FileField()
    jd = serializers.FileField()
