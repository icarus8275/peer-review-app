# 배포 및 WordPress 통합 가이드

## 📦 단계별 배포 프로세스

### 1단계: 프로젝트 빌드 테스트

배포하기 전에 로컬에서 빌드가 정상적으로 되는지 확인하세요.

```powershell
cd "d:\5. App Dev\peer review web"
npm run build
```

빌드가 성공하면 `dist` 폴더가 생성됩니다.

---

## 🚀 방법 1: Vercel 배포 (가장 추천!)

### Step 1: GitHub에 코드 업로드

1. **GitHub 계정 생성** (없으면):
   - https://github.com 접속
   - Sign up

2. **새 Repository 생성**:
   - https://github.com/new 접속
   - Repository name: `peer-review-app`
   - Public 또는 Private 선택
   - **Create repository** 클릭

3. **코드를 GitHub에 푸시**:

```powershell
cd "d:\5. App Dev\peer review web"

# Git 초기화
git init

# 모든 파일 추가
git add .

# 커밋
git commit -m "Initial commit: Peer Review Application"

# GitHub Repository와 연결 (여기서 USERNAME을 본인 GitHub 아이디로 변경!)
git remote add origin https://github.com/USERNAME/peer-review-app.git

# 푸시
git branch -M main
git push -u origin main
```

### Step 2: Vercel 배포

1. **Vercel 계정 생성**:
   - https://vercel.com 접속
   - "Sign Up" 클릭
   - "Continue with GitHub" 선택

2. **프로젝트 Import**:
   - Dashboard에서 **"Add New..."** → **"Project"** 클릭
   - GitHub에서 `peer-review-app` Repository 찾기
   - **"Import"** 클릭

3. **환경 변수 설정** (중요!):
   - "Environment Variables" 섹션에서 다음을 추가:

```
VITE_FIREBASE_API_KEY=AIzaSyBq3Le4m9F-xo0aa8p0rvVrI6frt3OS2Wg
VITE_FIREBASE_AUTH_DOMAIN=peer-review-app-b7d39.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=peer-review-app-b7d39
VITE_FIREBASE_STORAGE_BUCKET=peer-review-app-b7d39.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=572934185654
VITE_FIREBASE_APP_ID=1:572934185654:web:d3e1af1ee7dbde1efafc17
```

4. **배포**:
   - **"Deploy"** 버튼 클릭
   - 1-2분 대기
   - 완료! 🎉

5. **배포된 URL 확인**:
   - `https://peer-review-app-abc123.vercel.app` 형식의 URL을 받게 됩니다
   - 이 URL을 복사하세요!

---

## 🌐 방법 2: Netlify 배포 (대안)

### 간단한 방법: Drag & Drop

1. **빌드**:
```powershell
npm run build
```

2. **Netlify Drop**:
   - https://app.netlify.com/drop 접속
   - `dist` 폴더를 드래그하여 업로드
   - 완료!

3. **환경 변수 설정**:
   - Site settings → Environment variables
   - 위의 Firebase 환경 변수 모두 추가

---

## 🔗 WordPress 통합 방법

### 방법 A: Iframe 삽입 (가장 쉬움!) ⭐

1. **WordPress 관리자 페이지** 접속

2. **새 페이지 생성**:
   - Pages → Add New
   - 페이지 제목: "Peer Review System"

3. **HTML 편집 모드**로 전환:
   - 블록 추가 → "Custom HTML" 선택

4. **코드 붙여넣기** (URL을 본인의 Vercel URL로 변경!):

```html
<style>
  .peer-review-wrapper {
    width: 100%;
    max-width: 1400px;
    margin: 2rem auto;
    padding: 0 1rem;
  }
  
  .peer-review-iframe {
    width: 100%;
    height: 900px;
    border: none;
    border-radius: 16px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  }
  
  @media (max-width: 768px) {
    .peer-review-iframe {
      height: 800px;
      border-radius: 12px;
    }
  }
</style>

<div class="peer-review-wrapper">
  <iframe 
    src="https://your-vercel-url.vercel.app" 
    class="peer-review-iframe"
    title="Peer Review System"
    loading="lazy"
    allow="clipboard-write">
  </iframe>
</div>
```

5. **Publish** 클릭

---

### 방법 B: WordPress 플러그인 생성 (고급)

1. **FTP 또는 cPanel**로 접속

2. **플러그인 폴더 생성**:
   - `/wp-content/plugins/peer-review-integration/` 폴더 생성

3. **플러그인 파일 생성**:
   - 파일명: `peer-review-integration.php`
   - 아래 코드 복사:

```php
<?php
/**
 * Plugin Name: Peer Review Integration
 * Description: Team Work Peer Review System Integration
 * Version: 1.0.0
 * Author: Your Name
 */

if (!defined('ABSPATH')) exit;

class PeerReviewIntegration {
    
    private $app_url = 'https://your-vercel-url.vercel.app';
    
    public function __construct() {
        add_action('admin_menu', array($this, 'add_admin_menu'));
        add_shortcode('peer_review', array($this, 'render_shortcode'));
        add_action('admin_init', array($this, 'register_settings'));
    }
    
    public function add_admin_menu() {
        add_menu_page(
            'Peer Review',
            'Peer Review',
            'manage_options',
            'peer-review-system',
            array($this, 'render_admin_page'),
            'dashicons-groups',
            30
        );
    }
    
    public function register_settings() {
        register_setting('peer_review_settings', 'peer_review_app_url');
    }
    
    public function render_admin_page() {
        ?>
        <div class="wrap">
            <h1>Peer Review System Settings</h1>
            
            <form method="post" action="options.php">
                <?php settings_fields('peer_review_settings'); ?>
                <table class="form-table">
                    <tr>
                        <th scope="row">
                            <label for="peer_review_app_url">Application URL</label>
                        </th>
                        <td>
                            <input 
                                type="url" 
                                id="peer_review_app_url" 
                                name="peer_review_app_url" 
                                value="<?php echo esc_attr(get_option('peer_review_app_url', $this->app_url)); ?>"
                                class="regular-text"
                            />
                            <p class="description">Enter your deployed Peer Review app URL (Vercel/Netlify)</p>
                        </td>
                    </tr>
                </table>
                <?php submit_button(); ?>
            </form>
            
            <hr>
            
            <h2>How to Use</h2>
            <p>Add the shortcode <code>[peer_review]</code> to any page or post.</p>
            
            <h3>Shortcode Options:</h3>
            <ul>
                <li><code>[peer_review]</code> - Default (900px height)</li>
                <li><code>[peer_review height="1000px"]</code> - Custom height</li>
            </ul>
        </div>
        <?php
    }
    
    public function render_shortcode($atts = array()) {
        $atts = shortcode_atts(array(
            'height' => '900px',
            'width' => '100%'
        ), $atts);
        
        $url = get_option('peer_review_app_url', $this->app_url);
        
        $output = sprintf(
            '<div class="peer-review-wrapper" style="max-width: 1400px; margin: 2rem auto; padding: 0 1rem;">
                <iframe 
                    src="%s" 
                    width="%s" 
                    height="%s" 
                    frameborder="0"
                    style="border: none; border-radius: 16px; box-shadow: 0 10px 40px rgba(0,0,0,0.15);"
                    title="Peer Review System"
                    loading="lazy">
                </iframe>
            </div>',
            esc_url($url),
            esc_attr($atts['width']),
            esc_attr($atts['height'])
        );
        
        return $output;
    }
}

// Initialize plugin
new PeerReviewIntegration();
```

4. **플러그인 활성화**:
   - WordPress 관리자 → Plugins
   - "Peer Review Integration" 찾기
   - **Activate** 클릭

5. **사용 방법**:
   - 페이지나 포스트에 `[peer_review]` 입력
   - 또는 `[peer_review height="1000px"]`

---

### 방법 C: 메뉴 링크 추가 (가장 간단!)

1. **WordPress 관리자** → **Appearance** → **Menus**

2. **Custom Links** 클릭:
   - URL: `https://your-vercel-url.vercel.app`
   - Link Text: `Peer Review System`

3. **Add to Menu** 클릭

4. **Save Menu**

---

## 🎯 배포 체크리스트

### 배포 전:
- [ ] `.env` 파일 설정 완료
- [ ] Firebase Firestore Rules 퍼블리시
- [ ] Firebase Indexes 생성 완료
- [ ] 로컬에서 테스트 완료
- [ ] `npm run build` 성공

### 배포 후:
- [ ] Vercel/Netlify 환경 변수 설정
- [ ] 배포된 URL 접속 확인
- [ ] 교수 로그인 테스트
- [ ] 학생 로그인 테스트
- [ ] 리뷰 제출 테스트
- [ ] 모바일 반응형 확인

### WordPress 통합 후:
- [ ] Iframe 정상 표시 확인
- [ ] 로그인/로그아웃 테스트
- [ ] 모든 기능 작동 확인

---

## 🔄 업데이트 방법

### 코드 수정 후 재배포:

```powershell
# 변경사항 커밋
git add .
git commit -m "Update: 변경 내용"

# GitHub에 푸시
git push

# Vercel은 자동으로 재배포됩니다!
```

---

## 🆘 문제 해결

### "Cannot read properties of undefined"
→ Firebase 환경 변수를 Vercel에 추가했는지 확인

### Iframe이 WordPress에 안 보임
→ 브라우저 콘솔에서 에러 확인
→ URL이 정확한지 확인

### 학생 추가가 안 됨
→ Firebase Firestore Rules 퍼블리시 확인
→ Firebase Console에서 데이터 확인

### CORS 에러
→ Firebase Hosting을 사용하거나
→ Vercel의 `vercel.json` 설정 확인

---

## 💡 추가 팁

### 커스텀 도메인 사용 (선택):

1. **Vercel Dashboard** → **Settings** → **Domains**
2. 도메인 추가 (예: `peerreview.yourschool.edu`)
3. DNS 설정 업데이트

### QR 코드 생성:

배포된 URL로 QR 코드 생성:
- https://qr-code-generator.com
- URL 입력 → Download
- 학생들에게 공유 (모바일 접속 편리)

### 성능 최적화:

Vercel은 자동으로:
- ✅ CDN 배포
- ✅ Gzip 압축
- ✅ 캐싱
- ✅ HTTPS

---

## 📱 모바일 최적화 확인

배포 후 다음 기기에서 테스트:
- [ ] iPhone/Android
- [ ] iPad/Tablet
- [ ] Chrome Mobile
- [ ] Safari Mobile

---

## 🎓 사용자에게 공유할 정보

### 교수님께:
```
Peer Review System
URL: https://your-vercel-url.vercel.app

로그인:
1. "Professor" 선택
2. "Create New Course" 또는 "Access Existing Course"
3. Course 이름 및 Access Code 입력
4. Professor Password 설정/입력
```

### 학생들에게:
```
Peer Review System
URL: https://your-vercel-url.vercel.app

로그인:
1. "Student" 선택
2. Access Code 입력: [교수님이 제공]
3. 드롭다운에서 본인 이름 선택
4. Login

주의: 교수님이 등록한 이름과 정확히 일치해야 합니다!
```

---

## 📊 데이터 백업

정기적으로 Firebase Console에서 데이터 백업:

1. **Firebase Console** → **Firestore Database**
2. **Import/Export** 탭
3. **Export** 클릭
4. Cloud Storage에 백업 저장

---

## 🔒 보안 권장사항

### 프로덕션 환경:

1. **Firestore Rules 강화**:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // 읽기는 모두 허용
    match /{document=**} {
      allow read: if true;
    }
    
    // 쓰기는 제한 (선택사항)
    match /courses/{courseId} {
      allow write: if true; // 교수만 가능하도록 수정 가능
    }
  }
}
```

2. **교수 비밀번호 강화**:
   - 최소 8자 이상
   - 특수문자 포함 권장

3. **정기 모니터링**:
   - Firebase Console에서 사용량 확인
   - 비정상적인 접속 확인

---

## 🎉 완료!

이제 학생들은 언제 어디서나 접속하여 Peer Review를 제출할 수 있습니다!

**최종 확인:**
✅ Vercel 배포 완료
✅ WordPress 통합 완료
✅ 교수/학생 테스트 완료
✅ 모바일 테스트 완료

문제가 있으면 `TROUBLESHOOTING.md`를 참고하세요!

