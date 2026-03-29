document.addEventListener('DOMContentLoaded', () => {
    // DOM 요소 선택
    const eventNameInput = document.getElementById('eventName');
    const eventDateInput = document.getElementById('eventDate');
    const ddayText = document.getElementById('ddayText');
    const eventDisplay = document.getElementById('eventDisplay');

    // 단계 1: Local Storage에서 저장된 데이터 불러오기 함수
    const loadSavedData = () => {
        const savedName = localStorage.getItem('dday_eventName');
        const savedDate = localStorage.getItem('dday_eventDate');
        
        if (savedName) eventNameInput.value = savedName;
        if (savedDate) eventDateInput.value = savedDate;
        
        // 데이터가 렌더링 된 후 계산 수행
        updateDday();
    };

    // 단계 1: Local Storage에 데이터 저장하는 함수
    const saveData = () => {
        localStorage.setItem('dday_eventName', eventNameInput.value);
        localStorage.setItem('dday_eventDate', eventDateInput.value);
    };

    // 자정(Midnight) 기준으로 날짜 차이를 계산하는 핵심 로직
    const calculateDday = (targetDateStr) => {
        if (!targetDateStr) return null;

        const now = new Date();
        // 현재 시간의 자정(0시 0분 0초) 객체 생성
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        
        // 입력된 목표 날짜 파싱 (YYYY-MM-DD 형식)
        const targetDateParts = targetDateStr.split('-');
        // 월은 0부터 시작하므로 -1 처리
        const target = new Date(targetDateParts[0], targetDateParts[1] - 1, targetDateParts[2]);

        // 밀리초 단위 차이를 계산한 뒤 일(Day) 단위로 변환
        const diffTime = target.getTime() - today.getTime();
        
        // 자정 간의 비교이므로 반올림 처리를 통해 정확하게 계산
        const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

        return diffDays;
    };

    // D-Day UI 업데이트 함수
    const updateDday = () => {
        const title = eventNameInput.value.trim();
        const dateStr = eventDateInput.value;

        // 값을 입력/변경 할 때마다 로컬 스토리지에 자동 저장 (단계 1)
        saveData();

        // 날짜/이름 둘 다 없을 때의 기본(새 UI 템플릿) 화면
        if (!title && !dateStr) {
            ddayText.innerHTML = 'Capture the <br/><span class="text-primary-container">moment.</span>';
            eventDisplay.textContent = "New Countdown";
            return;
        }

        const days = calculateDday(dateStr);
        let ddayString = "D-DAY";

        // 날짜가 입력 된 경우 처리 로직
        if (days !== null) {
            if (days > 0) {
                ddayString = `D-${days}`;  // 미래의 날짜
            } else if (days === 0) {
                ddayString = `D-DAY`;      // 당일
            } else {
                ddayString = `D+${Math.abs(days)}`; // 과거의 날짜
            }
        }

        // 텍스트 색상을 테마에 맞추기 위한 span 태그 적용 (새 UI의 테마색 반영)
        ddayText.innerHTML = `<span class="text-primary-container">${ddayString}</span>`;
        
        // 부제목(이벤트 이름) 표시부
        if (title && dateStr) {
            eventDisplay.textContent = `${title}까지`;
        } else if (title && !dateStr) {
            eventDisplay.textContent = `${title}`;
        } else if (!title && dateStr) {
             eventDisplay.textContent = "목표일까지";
        }
    };

    // 이벤트 리스너: 사용자가 input에 타이핑하거나 날짜를 선택하는 순간 즉각 동작
    eventNameInput.addEventListener('input', updateDday);
    eventDateInput.addEventListener('input', updateDday);

    // 하단 'Reset Countdown' 버튼 동작
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            eventNameInput.value = '';
            eventDateInput.value = '';
            updateDday();
        });
    }

    // 초기 실행: 페이지 최초 로드 시 로컬 스토리지에 저장된 내용 렌더링
    loadSavedData();
});
