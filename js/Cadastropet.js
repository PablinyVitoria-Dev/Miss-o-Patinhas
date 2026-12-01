(() => {
  const form = document.querySelector('#animal-form');
  const photoInput = document.querySelector('#photo');
  const photoPreview = document.querySelector('#photo-preview');
  const uploadCard = document.querySelector('.upload-card');
  const photoError = document.querySelector('#photo-error');
  const toast = document.querySelector('#toast');

  const DATABASE_KEY = 'patinhas:temp:cadastro-animal';
  const MAX_PHOTO_SIZE = 5 * 1024 * 1024;
  let compressedPhoto = '';

  function readDatabase() {
    try {
      const saved = localStorage.getItem(DATABASE_KEY);
      return saved ? JSON.parse(saved) : window.PATINHAS_SEED;
    } catch {
      return window.PATINHAS_SEED;
    }
  }

  function saveDatabase(database) {
    localStorage.setItem(DATABASE_KEY, JSON.stringify(database));
  }

  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    window.setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Não foi possível ler a foto.'));
      reader.onload = () => {
        const image = new Image();
        image.onerror = () => reject(new Error('O arquivo não é uma imagem válida.'));
        image.onload = () => {
          const maxDimension = 1200;
          const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(image.width * scale);
          canvas.height = Math.round(image.height * scale);
          canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.78));
        };
        image.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function handlePhotoChange() {
    photoError.textContent = '';
    const file = photoInput.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      photoInput.value = '';
      photoError.textContent = 'Escolha uma imagem JPG ou PNG.';
      return;
    }

    if (file.size > MAX_PHOTO_SIZE) {
      photoInput.value = '';
      photoError.textContent = 'A foto deve ter no máximo 5 MB.';
      return;
    }

    try {
      compressedPhoto = await compressImage(file);
      photoPreview.src = compressedPhoto;
      photoPreview.hidden = false;
      uploadCard.classList.add('has-photo');
      uploadCard.querySelector('.upload-copy').textContent = 'Foto pronta para publicação';
    } catch (error) {
      photoError.textContent = error.message;
    }
  }

  function createAnimal(formData) {
    return {
      id: crypto.randomUUID?.() ?? String(Date.now()),
      name: formData.get('name').trim(),
      status: formData.get('status'),
      species: formData.get('species'),
      characteristics: formData.get('characteristics').trim(),
      region: formData.get('region').trim(),
      date: formData.get('date'),
      phone: formData.get('phone').trim(),
      image: compressedPhoto,
      createdAt: new Date().toISOString(),
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const database = readDatabase();
    const animal = createAnimal(new FormData(form));
    database.animals = [...(database.animals ?? []), animal];
    saveDatabase(database);

    form.reset();
    compressedPhoto = '';
    photoPreview.removeAttribute('src');
    photoPreview.hidden = true;
    uploadCard.classList.remove('has-photo');
    uploadCard.querySelector('.upload-copy').textContent = 'Clique para adicionar uma foto do animal';
    showToast('Animal cadastrado neste dispositivo.');
  }

  photoInput.addEventListener('change', handlePhotoChange);
  form.addEventListener('submit', handleSubmit);
})();
