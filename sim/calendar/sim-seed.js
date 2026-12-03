// 포트폴리오 체험판 전용: 처음 열었을 때 바로 달력이 보이도록 동의 기록과 예시 일정을 넣는다(이미 쓰던 자료가 있으면 건드리지 않는다).
(function(){try{
  var P='CapacitorStorage.',C=P+'campus.privacy.required',S=P+'campus-calendar-state-v1';
  if(!localStorage.getItem(C))localStorage.setItem(C,JSON.stringify({version:'2026-11-05.4',ageGroup:'14plus',required:true,acceptedAt:new Date().toISOString()}));
  if(!localStorage.getItem(S)){
    var day=function(n){var d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
    var ev=function(id,title,n,st,en){var e={id:'sample-'+id,title:title,startDate:day(n),endDate:day(n),allDay:!st,category:'personal',source:'local',description:'',location:''};if(st){e.startTime=st;e.endTime=en}return e};
    localStorage.setItem(S,JSON.stringify({version:1,settings:{schoolId:'cju',categories:{academic:true,personal:true,subscription:true},artworkSeed:1,autoShuffle:false},
      localEvents:[ev(1,'조별과제 회의',1,'15:00','16:00'),ev(2,'도서관 책 반납',3),ev(3,'동아리 모임',6,'18:00','20:00')],importantDates:[day(3)]}));
  }
}catch(e){}})();
