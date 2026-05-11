/**
 * main.js - 메인 페이지 (index.html) 모듈
 *
 * 이 모듈은 메인 페이지의 기능을 담당
 * - 히어로 섹션 배너 슬라이드 스와이퍼 초기화
 * - 인기 강의 목록 렌더링
 * - 신규 강의 목록 렌더링
 * - 카테고리 클릭 이벤트
 *
 * @module pages/main
 */

import { getPopularCourses } from "../modules/api.js";
import { formatPrice, renderStars } from "../modules/utils.js";

// 강의 렌더링 함수 =========================================
/**
 * 인기 강의 섹션을 렌더링
 */
export function renderPopularCourses() {
  const container = document.querySelector("#popularCourses");
  if (!container) return;

  // 인기 강의 가져오기(기본값: 10)
  const popularCourses = getPopularCourses();
  let htmlTags = "";

  htmlTags = popularCourses
    // courses.json 파일{} = item
    .map((item) => {
      const linkUrl = `course-detail.html?id=${item.id}`;

      return `
    <div class="swiper-slide">
        <a href="${linkUrl}" class="course-card">
         <img
          src="${item.thumbnail || "https://picsum.photos/400/225?random=0"}"
          alt="${item.title}"
          class="course-card-thumbnail"
         />

         <div class="course-card-content">
          <h3 class="course-card-title">${item.title}</h3>
          <p class="course-card-instructor">${item.instructor}</p>

          <div class="course-card-meta">
           <div class="course-card-rating">
            ${renderStars(item.rating)}
            <span>${item.rating}</span>
           </div>
           <span class="course-card-students">${item.students.toLocaleString()}명</span>
          </div>

          <div class="course-card-price">${formatPrice(item.price)}</div>
         </div>
        </a>
    </div>
  `;
    })
    .join("");

  container.innerHTML = htmlTags;
}

// 스와이퍼 (Swiper) 초기화 ================================
/**
 * 히어로 섹션의 Swiper를 초기화
 * Swiper 라이브러리가 로드된 후에 호출해야 합니다.
 */
export function initHeoroCarousel() {
  const pauseBtn = document.querySelector(
    ".hero-swiper .play-pause-btn .fa-pause",
  );
  const playBtn = document.querySelector(
    ".hero-swiper .play-pause-btn .fa-play",
  );
  let isPlaying = true;
  let heroSwiperInstance = null;

  // 이미 인스턴스가 있으면 제거
  if (heroSwiperInstance) {
    heroSwiperInstance.destroy(true, true);
  }

  heroSwiperInstance = new Swiper(".hero-swiper", {
    loop: true,
    autoplay: {
      delay: 3500,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".hero-swiper .carousel-pagination",
      type: "fraction",
      renderFraction: function (currentClass, totalClass) {
        return `
        <span class="${currentClass}"></span>
        <span>/</span>
        <span class="${totalClass}"></span>
    `;
      },
    },
    navigation: {
      nextEl: ".hero-swiper .next-btn",
      prevEl: ".hero-swiper .prev-btn",
    },
  });

  if (isPlaying) {
    pauseBtn.style.display = "block";
    playBtn.style.display = "none";
  }

  pauseBtn.addEventListener("click", () => {
    heroSwiperInstance.autoplay.stop();
    pauseBtn.style.display = "none";
    playBtn.style.display = "block";
    isPlaying = false;
  });
  playBtn.addEventListener("click", () => {
    heroSwiperInstance.autoplay.start();
    playBtn.style.display = "none";
    pauseBtn.style.display = "block";
    isPlaying = true;
  });
}

/**
 * 인기 강의 섹션 Swiper를 초기화
 */
export function initPopularCoursesSwiper() {
  let popularSwiperInstance = null;

  // 이미 인스턴스가 있으면 제거
  if (popularSwiperInstance) {
    popularSwiperInstance.destroy(true, true);
  }

  popularSwiperInstance = new Swiper("#popularCoursesSwiper", {
    // Default parameters
    slidesPerView: 1,
    spaceBetween: 16,
    // Responsive breakpoints
    breakpoints: {
      480: {
        slidesPerView: 2,
        spaceBetween: 16,
      },
      768: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 4,
        spaceBetween: 24,
      },
    },

    navigation: {
      nextEl: ".popular-next",
      prevEl: ".popular-prev",
    },
  });
}

/**
 * 신규 강의 섹션 Swiper를 초기화
 */
export function initNewCoursesSwiper() {}
