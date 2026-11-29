p=r'src/videos/linkinParkAnthemV2Svg/LinkinParkAnthemV2Svg.tsx'
text=open(p,encoding='utf-8').read()
old_start='      <TextPop text={"CHESTER NÃO QUERIA'
old_end='      <Audio src={staticFile("linkin-park-anthem-v2-svg/voice.wav")} />'
s=text.index(old_start)
e=text.index(old_end, s)+len(old_end)
new=r'''      <TextPop text={"CHESTER NÃO QUERIA\nESSA MÚSICA..."} a={0.2} b={2.8} top="12%" fontSize={58} />
      <TextPop text={"A MÚSICA QUE VIRARIA\nLENDA"} a={2.9} b={4.5} top="12%" fontSize={60} color="#ffd36b" />
      <TextPop text={"MIKE CRIOU\nIN THE END"} a={5.0} b={8.5} top="12%" fontSize={64} />
      <TextPop text={"PIANO + RAP\n+ REFRÃO"} a={8.6} b={11.0} top="13%" fontSize={58} color="#ffd36b" />
      <TextPop text={"CHESTER QUERIA\nMAIS PESADO"} a={11.5} b={14.5} top="13%" fontSize={60} color="#ff3b3b" />
      <TextPop text={"ELE NÃO QUERIA\nNO ÁLBUM"} a={17.8} b={21.2} top="12%" fontSize={64} color="#ff3b3b" />
      <TextPop text={"MIKE ACREDITOU\nNELA"} a={21.7} b={24.5} top="13%" fontSize={62} />
      <TextPop text={"CHESTER ADMITIU:\nESTAVA ERRADO"} a={27.8} b={31.6} top="12%" fontSize={58} />
      <TextPop text={"VIROU UM HINO\nDO LINKIN PARK"} a={32.1} b={36.0} top="12%" fontSize={62} color="#ffd36b" />
      <TextPop text={"COMPARTILHA ESSE\nVÍDEO"} a={41.6} b={46.7} top="12%" fontSize={60} color="#ff3b3b" />
      <TextPop text={"SEGUE A PÁGINA"} a={47.2} b={51.4} top="12%" fontSize={64} color="#ffd36b" />
      <Audio src={staticFile("linkin-park-anthem-v2-svg/voice.wav")} />'''
open(p,'w',encoding='utf-8').write(text[:s]+new+text[e:])
print('ok')
