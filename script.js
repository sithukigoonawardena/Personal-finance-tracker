const openModalBtn = document.querySelector('.header-container button');
const modalOverlay = document.querySelector('.modal-overlay');
const cancleBtn = document.getElementById('cancle-btn');
const addBtn = document.getElementById('add-btn');
const emojiInput = document.getElementById('emoji');
const nameInput =document.getElementById('name');
const grid = document.querySelector('catagory-grid');

openModalBtn.addEventListener('click' ,function(){
    modalOverlay.style.display ='flex';
});

cancleBtn.addEventListener('click' ,function(){
    modalOverlay.style.display ='none';
});