import Swiper from 'swiper/bundle';
import 'swiper/css/bundle';

const BannerSwiper = new Swiper('.banner__swiper', {
    loop: true,
    pagination: {
        el: '.banner__swiper__pagination',
        clickable: true,
    },
});

const PopularSwiper = new Swiper('.popular__list', {
    // loop: true,
    slidesPerView: 'auto',
    spaceBetween: 24,
    speed: 400,
    navigation: {
        nextEl: '.popular .slider-next',
        prevEl: '.popular .slider-prev', 
    },
    breakpoints: {
        0: {
            spaceBetween: 8,
        },
        768:{
            spaceBetween: 24,
        },
    }
});

const NewProductsSwiper = new Swiper('.new-products__list', {
    // loop: true,
    slidesPerView: 'auto',
    spaceBetween: 24,
    speed: 400,
    navigation: {
        nextEl: '.new-products .slider-next',
        prevEl: '.new-products .slider-prev', 
    },
    breakpoints: {
        0: {
            spaceBetween: 8,
        },
        768:{
            spaceBetween: 24,
        },
    }
});

const reviewsSwiper = new Swiper('.reviews__items', {
    // loop: true,
    slidesPerView: 'auto',
    spaceBetween: 24,
    speed: 400,
    navigation: {
        nextEl: '.reviews .slider-next',
        prevEl: '.reviews .slider-prev', 
    },
    breakpoints: {
        0: {
            spaceBetween: 8,
        },
        768:{
            spaceBetween: 24,
        },
    }
});


const recommendationsSwiper = new Swiper('.recommendations__list', {
    // loop: true,
    slidesPerView: '6',
    spaceBetween: 24,
    speed: 400,
    // pagination: {
    //     el: '.popular__swiper__pagination',
    //     clickable: true,
    // },
    navigation: {
        nextEl: '.recommendations .slider-next',
        prevEl: '.recommendations .slider-prev', 
    },
});


const cartExtraSwiper = new Swiper('.cart__extra__list', {
    // loop: true,
    slidesPerView: 'auto',
    spaceBetween: 8,
    speed: 400,
    // pagination: {
    //     el: '.popular__swiper__pagination',
    //     clickable: true,
    // },
    navigation: {
        nextEl: '.recommendations .slider-next',
        prevEl: '.recommendations .slider-prev', 
    },
});