// The page for people who had her juice before.
{const{$,chips,got,line,need,deliver}=Core;
chips('had','checkbox',[['Ginger'],['Apple'],['Orange'],['A juice made just for me'],['I forget the name']]);
chips('ok','radio',[['Yes, with my first name'],['Yes, but no name'],['No, just for Aline']],'No, just for Aline');chips('want','radio',[['Yes, call me'],['Maybe later'],['Just saying hi']]);
$('wb').addEventListener('submit',e=>{e.preventDefault();if(!need([['name','Add your name so Aline knows it’s you.']]))return;
  deliver('A past customer wrote in',`Hi Aline, it's ${$('name').value.trim()}!\n\n`+line('I used to get',got('had'))+line('What I remember',$('mem').value.trim())+line('What made me come back',$('why').value.trim())+line('Want it again',got('want'))+line('Can you share my words',got('ok'))+line('Reach me at',$('reach').value.trim()))})}
