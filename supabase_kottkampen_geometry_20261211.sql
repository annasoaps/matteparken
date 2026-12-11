-- Kottkampen: add the three geometry games without overwriting later prize/round changes.
-- Applies to existing SQL question generator and teacher validation in-place.
-- Does not modify saved sessions, questions, scores or rewards.
do $kottkamp_geometry$
declare
 question_definition text;
 teacher_definition text;
 geometry_cases text := $geometry_cases$
   when 'geometryPerimeter' then
    -- Based on Omkretsjakten. Each prompt states every required measurement.
    style:=floor(random()*4)::int;
    unit_name:=(array['cm','dm','m'])[1+floor(random()*3)::int];
    if style=0 then
     select z.bas,z.sida into a,b from
      (values (6,5),(10,13),(16,10),(12,10),(18,15)) z(bas,sida)
      order by random() limit 1;
     prompt_text:='En likbent triangel har basen '||a||' '||unit_name||
      ' och de andra sidorna '||b||' '||unit_name||
      ' vardera. Hur stor är omkretsen (i '||unit_name||')?';
     result_value:=a+2*b;
    elsif style=1 then
     a:=5+floor(random()*11)::int;
     b:=3+floor(random()*9)::int;
     prompt_text:='En rektangel har längden '||a||' '||unit_name||
      ' och bredden '||b||' '||unit_name||
      '. Vad är omkretsen (i '||unit_name||')?';
     result_value:=2*(a+b);
    elsif style=2 then
     select z.ovre,z.undre,z.sida into a,b,d from
      (values (6,12,5),(8,14,5),(10,16,5),(4,10,5),(6,16,13),(8,18,13))
      z(ovre,undre,sida) order by random() limit 1;
     prompt_text:='En likbent parallelltrapets har två parallella sidor på '||
      a||' och '||b||' '||unit_name||' samt två sneda sidor på '||
      d||' '||unit_name||' vardera. Beräkna omkretsen (i '||unit_name||').';
     result_value:=a+b+2*d;
    else
     a:=2+floor(random()*11)::int;
     if random()<0.5 then
      prompt_text:='En cirkel har radien '||a||' '||unit_name||
       '. Beräkna omkretsen (i '||unit_name||
       '). Använd π = 3,14 och avrunda till två decimaler.';
     else
      prompt_text:='En cirkel har diametern '||(2*a)||' '||unit_name||
       '. Beräkna omkretsen (i '||unit_name||
       '). Använd π = 3,14 och avrunda till två decimaler.';
     end if;
     result_value:=round(3.14::numeric*2*a,2);
    end if;
    delta:=case when result_value<20 then 1 when result_value<100 then 5 else 10 end;
   when 'geometryArea' then
    -- Based on Areautmaningen.
    style:=floor(random()*4)::int;
    unit_name:=(array['cm','dm','m'])[1+floor(random()*3)::int];
    if style=0 then
     select z.bas,z.hojd into a,b from
      (values (6,4),(10,12),(16,6),(12,8),(18,12)) z(bas,hojd)
      order by random() limit 1;
     prompt_text:='En triangel har basen '||a||' '||unit_name||
      ' och den vinkelräta höjden '||b||' '||unit_name||
      '. Vilken är arean (i '||unit_name||'²)?';
     result_value:=a*b/2.0;
    elsif style=1 then
     a:=5+floor(random()*11)::int;
     b:=3+floor(random()*9)::int;
     prompt_text:='En rektangel har längden '||a||' '||unit_name||
      ' och bredden '||b||' '||unit_name||
      '. Vilken är arean (i '||unit_name||'²)?';
     result_value:=a*b;
    elsif style=2 then
     select z.ovre,z.undre,z.hojd into a,b,d from
      (values (6,12,4),(8,14,4),(10,16,4),(4,10,4),(6,16,12),(8,18,12))
      z(ovre,undre,hojd) order by random() limit 1;
     prompt_text:='En parallelltrapets har parallella sidor på '||
      a||' och '||b||' '||unit_name||' och den vinkelräta höjden '||
      d||' '||unit_name||'. Vilken är arean (i '||unit_name||'²)?';
     result_value:=(a+b)*d/2.0;
    else
     a:=2+floor(random()*11)::int;
     if random()<0.5 then
      prompt_text:='En cirkel har radien '||a||' '||unit_name||
       '. Beräkna arean (i '||unit_name||
       '²). Använd π = 3,14 och avrunda till två decimaler.';
     else
      prompt_text:='En cirkel har diametern '||(2*a)||' '||unit_name||
       '. Beräkna arean (i '||unit_name||
       '²). Använd π = 3,14 och avrunda till två decimaler.';
     end if;
     result_value:=round(3.14::numeric*a*a,2);
    end if;
    delta:=case when result_value<20 then 1 when result_value<100 then 5 else 10 end;
   when 'geometryVolume' then
    -- Based on Volymverkstan; cube, cuboid, triangular prism, given base area.
    style:=floor(random()*4)::int;
    unit_name:=(array['cm','dm','m'])[1+floor(random()*3)::int];
    if style=0 then
     a:=3+floor(random()*7)::int;
     prompt_text:='En kub har kantlängden '||a||' '||unit_name||
      '. Vilken är volymen (i '||unit_name||'³)?';
     result_value:=a*a*a;
    elsif style=1 then
     a:=5+floor(random()*8)::int;
     b:=2+floor(random()*5)::int;
     d:=3+floor(random()*6)::int;
     prompt_text:='Ett rätblock har längden '||a||', bredden '||b||
      ' och höjden '||d||' '||unit_name||
      '. Vilken är volymen (i '||unit_name||'³)?';
     result_value:=a*b*d;
    elsif style=2 then
     a:=(array[4,6,8,10,12])[1+floor(random()*5)::int];
     b:=3+floor(random()*6)::int;
     d:=3+floor(random()*6)::int;
     prompt_text:='Ett triangelprisma har triangelformad basyta med basen '||
      a||' '||unit_name||' och triangelhöjden '||b||' '||unit_name||
      '. Prismats längd är '||d||' '||unit_name||
      '. Vilken är volymen (i '||unit_name||'³)?';
     result_value:=a*b*d/2.0;
    else
     a:=(array[12,16,18,20,24,30,36,40,48])[1+floor(random()*9)::int];
     b:=(array[3,4,5,6,8,10])[1+floor(random()*6)::int];
     prompt_text:='Ett prisma har basytans area '||a||' '||unit_name||
      '² och höjden '||b||' '||unit_name||
      '. Vilken är volymen (i '||unit_name||'³)?';
     result_value:=a*b;
    end if;
    delta:=case when result_value<20 then 1 when result_value<100 then 5 else 10 end;
$geometry_cases$;
begin
 question_definition:=pg_get_functiondef('private.kottkamp_question_for(uuid,integer)'::regprocedure);
 if position('when ''geometryPerimeter'' then' in question_definition)=0 then
  if position('when ''scientificNotation'' then' in question_definition)=0 then
   raise exception 'Unrecognized Kottkampen question generator: stopped without changes';
  end if;
  question_definition:=replace(question_definition,
   'when ''scientificNotation'' then',
   geometry_cases||E'\n   when ''scientificNotation'' then');
  execute question_definition;
 end if;

 teacher_definition:=pg_get_functiondef('private.kottkamp_teacher_impl(text,uuid,jsonb)'::regprocedure);
 if position('''geometryVolume''' in teacher_definition)=0 then
  if position('''scientificNotation'']);' in teacher_definition)=0
     or position('array_length(games,1),0)>15' in teacher_definition)=0 then
   raise exception 'Unrecognized Kottkampen teacher game list: stopped without changes';
  end if;
  teacher_definition:=replace(teacher_definition,
   '''scientificNotation'']);',
   '''scientificNotation'',''geometryPerimeter'',''geometryArea'',''geometryVolume'']);');
  teacher_definition:=replace(teacher_definition,
   'array_length(games,1),0)>15',
   'array_length(games,1),0)>18');
  execute teacher_definition;
 end if;
end $kottkamp_geometry$;
