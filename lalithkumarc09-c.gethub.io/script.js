// Minimal JS for small interactions
document.addEventListener('DOMContentLoaded', function(){
const downloadBtn = document.getElementById('downloadCv');
downloadBtn.addEventListener('click', function(e){
e.preventDefault();
// If you have a CV file, set its path here. For now we'll open GitHub profile as fallback.
const cvUrl = 'http://github.com/lalithkumarc09-c';
window.open(cvUrl, '_blank');
});
});