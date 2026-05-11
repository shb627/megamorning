/**
 * courseDetail.js 강의 상세 페이지 (course-detail.html) 모듈
 *
 * 이 모듈은 강의 상세 페이지의 기능을 담당합니다.
 * - 강의 정보 표시
 * - 커리큘럼 표시
 *
 * @module courseDetail
 */

import { getCourseById, getCourses, saveCourses } from "../modules/storage.js";
import {
  formatPrice,
  renderStars,
  getQueryParam,
  formatDuration,
} from "../modules/utils.js";

// 상태 관리 ======================================================================
/** @type {Object|null} 현재 강의 데이터 */
let currentCourse = null;

// 강의 로드 함수 =================================================================
/**
 * URL 파라미터에서 강의 ID를 읽어서 강의 정보를 로드합니다.
 *
 * @returns {boolean} 로드 성공 여부
 */
function loadCourse() {
  const courseId = parseInt(getQueryParam("id"));

  if (!courseId) {
    return false;
  }

  currentCourse = getCourseById(courseId);

  if (!currentCourse) {
    return false;
  }

  return true;
}

// 렌더링 함수 ====================================================================
/**
 * 강의 상세 정보를 렌더링합니다.
 */
export function renderCourseDetail() {
  const container = document.querySelector("#courseDetailContent");

  //레슨 ID 찾기 (첫번째 레슨)
  const firstLessonId = () => {
    if (!currentCourse?.curriculum?.length) return 1;

    for (const section of currentCourse.curriculum) {
      if (section.lessons?.length) return section.lessons[0].id;
    }

    return 1;
  };

  container.innerHTML = `
    <nav class="breadcrumb">
      <a href="index.html" class="breadcrumb-link">
       <i class="fa-solid fa-chevron-left"></i>
       홈으로
      </a>
     </nav>

     <div class="course-detail-header">
      <div class="course-detail-thumbnail">
       <img
        src="${currentCourse.thumbnail}"
        alt="${currentCourse.title}"
       />
      </div>

      <div class="course-detail-info">
       <h1>${currentCourse.title}</h1>
       <p class="course-instructor">강사: ${currentCourse.instructor}</p>

       <div class="course-meta">
        <div class="course-rating">
         ${renderStars(currentCourse.rating)}
         <span>${currentCourse.rating}</span>
         <span class="course-reviews">${currentCourse.reviews}개 후기</span>
        </div>

        <div class="course-students">${currentCourse.students}명 수강</div>
       </div>

       <div class="course-price">${formatPrice(currentCourse.price)}</div>

       <div class="course-actions">
        <div class="purchase-buttons">
         <a href="course-player.html?courseId=${currentCourse.id}&lessonId=${firstLessonId}" class="btn btn-primary btn-block" id="enrollBtn">
          수강하기
         </a>
         <button class="btn btn-secondary btn-block" id="addToCartBtn">
          장바구니 담기
         </button>
        </div>
       </div>
      </div>
     </div>

     <div class="course-detail-body">
      <div class="course-description">
       <h2>강의 소개</h2>
       <p>
        UI/UX 디자인의 기본 원칙과 실무 프로세스를 학습합니다. 사용자 중심
        디자인을 이해합니다.
       </p>
      </div>

      <div class="course-curriculum">
       <h2>커리큘럼</h2>
       <div class="curriculum-content">
       ${renderCurriculum()}
       </div>
      </div>
     </div>
 `;
}

// 커리큘럼 렌더링============
/**
 * 커리큘럼을 렌더링 합니다.
 * @returns {string} HTML 문자열
 */
function renderCurriculum() {
  let curriculumHtml = "";

  for (const section of currentCourse.curriculum) {
    curriculumHtml += `
     <div class="curriculum-section">
         <h3>${section.title}</h3>
         <ul class="curriculum-lessons">
    `;

    for (const lesson of section.lessons) {
      curriculumHtml += `
      <li class="curriculum-lesson">
           <span class="lesson-icon">
            <i class="fa-solid fa-play"></i>
           </span>
           <span class="lesson-title">${lesson.title}</span>
           <span class="lesson-duration">${formatDuration(lesson.duration)}</span>
          </li>`;
    }

    curriculumHtml += `</ul></div>`;
  }

  return curriculumHtml;
}

// 페이지 초기화 ===========================================
/**
 * 강의 상세 페이지를 초기화합니다.
 */
export function initCourseDetailPage() {
  if (loadCourse()) {
    renderCourseDetail();
  }
}
