

from django.urls import path
from .views import FileUploadView, MatchScoreView

urlpatterns = [
    path('upload/', FileUploadView.as_view(), name='file-upload'),
    path('match/', MatchScoreView.as_view(), name='match-score'),
]
