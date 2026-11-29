p=r'src/videos/linkinParkAnthemV2Svg/LinkinParkAnthemV2Svg.tsx'
text=open(p,encoding='utf-8').read()
old_start='      <TextPop text={"A MAIOR'
old_end='      <Audio src={staticFile("linkin-park-anthem-v2-svg/voice.wav")} />'
s=text.index(old_start)
e=text.index(old_end, s)+len(old_end)
new=r'''      <TextPop text={"CHESTER NÃO QUERIA\nESSA MÚSICA..."} a={0.2} b={2.8} top="12%" fontSize={58} />
      <TextPop text={"A MÚSICA QUE VIRARIA\nLENDA"} a={2.9} b={4.6} top="12%" fontSize={60} color="#ffd36b" />
      <TextPop text={"MIKE CRIOU\nIN THE END"} a={4.8} b={8.5} top="12%" fontSize={64} />
      <TextPop text={"PIANO + RAP\n+ GUITARRA"} a={8.6} b={13.5} top="13%" fontSize={56} color="#ffd36b" />
      <TextPop text={"CHESTER QUERIA\nMAIS PESADO"} a={13.8} b={17.0} top="13%" fontSize={60} color="#ff3b3b" />
      <TextPop text={"ELE NÃO QUERIA\nNO ÁLBUM"} a={17.2} b={22.4} top="12%" fontSize={64} color="#ff3b3b" />
      <TextPop text={"MIKE ACREDITOU\nNELA"} a={22.6} b={25.0} top="13%" fontSize={62} />
      <TextPop text={"TINHA ALGO\nESPECIAL"} a={25.2} b={30.5} top="13%" fontSize={62} color="#ffd36b" />
      <TextPop text={"CHESTER ADMITIU:\nESTAVA ERRADO"} a={30.8} b={34.1} top="12%" fontSize={58} />
      <TextPop text={"VIROU UM HINO\nDO LINKIN PARK"} a={34.3} b={38.5} top="12%" fontSize={62} color="#ffd36b" />
      <TextPop text={"COMPARTILHA ESSE\nVÍDEO"} a={45.2} b={51.2} top="12%" fontSize={60} color="#ff3b3b" />
      <TextPop text={"SEGUE A PÁGINA"} a={51.4} b={56.1} top="12%" fontSize={64} color="#ffd36b" />
      <Audio src={staticFile("linkin-park-anthem-v2-svg/voice.wav")} />'''
open(p,'w',encoding='utf-8').write(text[:s]+new+text[e:])
print('ok')
