// 도면함과 3D 모듈을 읽지 못한 경우에도 빈 화면으로 남지 않게 한다.
const error = document.getElementById('boot-error')
error.querySelector('a').href = location.href
error.querySelector('a').onclick = event => { event.preventDefault(); location.reload() }
import('./open.js?v=winter-review-1').catch(e => {
  error.hidden = false
  console.error('건축실을 열지 못했습니다.', e)
})
