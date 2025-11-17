const gallery = document.getElementById('gallery');
const folder = 'images/';

// Liste over billeder - tilføj flere efter behov
const billeder = [
    'Black Widow.jpg',
    'Deadpool.jpg',
    'Jean Grey.jpg',
    'Wolverine.jpg',
    'Wasp.jpg',
    'Superman.jpg',
    'Spider Man.jpg',
    'Wonder Woman.jpg',
    'Hulk.jpg',
    'Batman.jpg',
    'Flash.jpg',
    'Aquaman.jpg',
    'Captain America.jpg',
    'Iron Man.jpg',
    'Captain Marvel.jpg',
    'Scarlet Witch.jpg',
    'Thor.jpg',
    'Hawkeye.jpg',
    'Ant-Man.jpg',
    'Doctor Strange.jpg'
];

billeder.forEach(file => {
    const card = document.createElement('div');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = folder + file;

    // Lav navnet pænere
    const name = file.split('.')[0];
    const navn = name.charAt(0).toUpperCase() + name.slice(1);
    const caption = document.createElement('div');
    caption.textContent = navn;

    card.appendChild(img);
    card.appendChild(caption);

    // Klik-event: skifter mellem "clicked" og normal
    card.addEventListener('click', () => {
        card.classList.toggle('clicked');  // <-- toggle skifter til/fra
    });

    gallery.appendChild(card);
});

