import PluginPage, { ContactLink, EffectiveDate } from '../plugin-page';
import styles from '../plugin.module.css';

export const metadata = {
  title: '지원·문의 | 평어담 ChatGPT 플러그인',
  description: '평어담 ChatGPT 플러그인 사용 문의와 오류 신고 방법을 안내합니다.',
};

export default function SupportPage() {
  return (
    <PluginPage
      page="support"
      intro="평어담을 사용하는 성인 교사의 이용 문의와 오류 신고를 받습니다."
    >
      <section className={styles.contact}>
        <h2>이메일로 문의하기</h2>
        <ContactLink subject="평어담 플러그인 문의" />
        <p>주소를 누르면 기기에 설정된 메일 앱에서 문의 메일을 작성할 수 있습니다.</p>
      </section>
      <section>
        <h2>오류를 신고할 때</h2>
        <ul>
          <li><strong>사용 환경</strong> — 기기와 운영체제, 사용한 ChatGPT 화면(웹 또는 앱), 브라우저나 앱 버전</li>
          <li><strong>작업 단계</strong> — 자료 첨부, 평가계획 검토, 문장 생성·승인, 조합, 다운로드 등 문제가 발생한 단계와 직전에 한 작업</li>
          <li><strong>오류 메시지</strong> — 화면에 나타난 문구와 문제가 발생한 시각</li>
        </ul>
        <p className={styles.notice}>
          문의 전에 학생 이름, 학번 등 학생을 식별할 수 있는 정보를 가려 주세요.
          메일 본문뿐 아니라 첨부 파일, 파일명, 오류 화면도 확인해 주세요.
        </p>
      </section>
      <p className={styles.date}>시행일 <EffectiveDate /></p>
    </PluginPage>
  );
}
