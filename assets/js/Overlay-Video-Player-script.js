function initVideoModal() {
    // No duplicar si ya existe el modal
    if (document.querySelector('.video-modal')) return;

    document.body.insertAdjacentHTML('beforeend', `<div class="modal fade video-modal" role="dialog" tabindex="-1">
    <div class="modal-dialog modal-xl modal-dialog-centered" role="document">
        <div class="modal-content bg-transparent border-0" style="position:relative;">
            <div class="ratio ratio-16x9"><iframe class="rounded" allowfullscreen allow="autoplay"></iframe></div>
            <button class="video-modal-close" data-bs-dismiss="modal" aria-label="Cerrar">&#x2715;</button>
        </div>
    </div>
</div>`);

    let modalElement = document.querySelector('.video-modal');
    let modal = new bootstrap.Modal(modalElement);
    let modalIframe = modalElement.querySelector('iframe');
    let iframeParent = modalIframe.parentNode;

    modalElement.addEventListener('hidden.bs.modal', () => {
        modalIframe.remove();
        modalIframe.src = 'about:blank';
    });

    document.querySelectorAll('.video-thumb').forEach(thumb => {
        let link = thumb.querySelector('a');
        if (!link) return;

        let match = link.href.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i);
        if (!match || !match[1]) return;

        let videoID = match[1];

        link.addEventListener('click', e => {
            e.preventDefault();
            modalIframe.remove();

            let url = 'https://www.youtube.com/embed/' + videoID;
            if (thumb.classList.contains('autoplay')) url += '?autoplay=1';

            modalIframe.src = url;
            iframeParent.append(modalIframe);
            modal.show();
        });
    });
}

// Usar window 'load' garantiza que Bootstrap (script externo) ya está disponible
window.addEventListener('load', initVideoModal);