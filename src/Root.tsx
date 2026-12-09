import React from "react";
import { Composition, staticFile } from "remotion";
import { Scene, myCompSchema } from "./Scene";
import { getMediaMetadata } from "./helpers/get-media-metadata";
import { BridgeShort, BRIDGE_FRAMES } from "./videos/bridge/Bridge";
import { JimiShort, JIMI_DURATION } from "./videos/jimi/JimiShort";
import { Jimi3DShort, JIMI3D_DURATION } from "./videos/jimi3d/Jimi3D";
import { GatoBanheiro, GATO_FRAMES, GATO_FPS } from "./videos/gatoBanheiro/GatoBanheiro";
import { QueenStadium, QUEEN_FRAMES, QUEEN_FPS } from "./videos/queenStadium/QueenStadium";
import { LinkinParkAnthem, LP_FRAMES, LP_FPS } from "./videos/linkinParkAnthem/LinkinParkAnthem";
import { LinkinParkAnthemV2Svg, LPAV2_FPS, LPAV2_FRAMES } from "./videos/linkinParkAnthemV2Svg/LinkinParkAnthemV2Svg";
import { LinkinParkDirecaoSeria, LPDS_FPS, LPDS_FRAMES } from "./videos/linkinParkDirecaoSeria/LinkinParkDirecaoSeria";
import { LinkinParkInTheEndChorus, LPITE_FPS, LPITE_FRAMES } from "./videos/linkinParkInTheEndChorus/LinkinParkInTheEndChorus";
import { MulekeDeVila, MULEKE_FPS, MULEKE_FRAMES } from "./videos/mulekeDeVila/MulekeDeVila";
import { LinkinParkCrawling, CRAWL_FRAMES, CRAWL_FPS } from "./videos/linkinParkCrawling/LinkinParkCrawling";
import { LinkinParkJayz, JAYZ_FRAMES, JAYZ_FPS } from "./videos/linkinParkJayz/LinkinParkJayz";
import { ChesterCrawling, CHESTER_CRAWL_FRAMES, CHESTER_CRAWL_FPS } from "./videos/chesterCrawling/ChesterCrawling";
import { ChesterCrawlingChorusDemo, CHESTER_CRAWLING_DEMO_FPS, CHESTER_CRAWLING_DEMO_FRAMES } from "./videos/chesterCrawlingChorusDemo/ChesterCrawlingChorusDemo";
import { Chester3dChibiDemo, CHESTER_3D_DEMO_FPS, CHESTER_3D_DEMO_FRAMES } from "./videos/chester3dChibiDemo/Chester3dChibiDemo";
import { Mike3dChibiDemo, MIKE_3D_DEMO_FPS, MIKE_3D_DEMO_FRAMES } from "./videos/mike3dChibiDemo/Mike3dChibiDemo";
import { LinkinParkHistoriaGeracao, LP_HIST_FPS, LP_HIST_FRAMES } from "./videos/linkinParkHistoriaGeracao/LinkinParkHistoriaGeracao";
import { GalinheiroSeguro3d, GALINHEIRO_FPS, GALINHEIRO_FRAMES } from "./videos/galinheiroSeguro3d/GalinheiroSeguro3d";
import { MikeShinoda, MIKE_FRAMES, MIKE_FPS } from "./videos/mikeShinoda/MikeShinoda";
import { LinkinParkChesterTapeShort, CHESTER_TAPE_FRAMES, CHESTER_TAPE_FPS } from "./videos/linkinParkChesterTape/LinkinParkChesterTape";
import { LinkinParkOneMoreLightShort, OML_FRAMES, OML_FPS } from "./videos/linkinParkOneMoreLight/LinkinParkOneMoreLight";
import { BreakingTheHabitOriginShort, BTH_FRAMES, BTH_FPS } from "./videos/breakingTheHabitOrigin/BreakingTheHabitOrigin";
import { EmilyArmstrongLinkinParkOriginShort, EML_FRAMES, EML_FPS } from "./videos/emilyArmstrongLinkinParkOrigin/EmilyArmstrongLinkinParkOrigin";
import { LinkinParkEmilyFirstIntroductionShort, LPEI_FRAMES, LPEI_FPS } from "./videos/linkinParkEmilyFirstIntroduction/LinkinParkEmilyFirstIntroduction";
import { MendigagemDigitalSegueAiShort, MDSA_FRAMES, MDSA_FPS } from "./videos/mendigagemDigitalSegueAi/MendigagemDigitalSegueAi";
import { OneMoreLightStoryShort, OMLS_FRAMES, OMLS_FPS } from "./videos/oneMoreLightStory/OneMoreLightStory";
import { ChesterStagePoc, CHESTER_STAGE_POC_DURATION, CHESTER_STAGE_POC_FPS } from "./characters/poc/ChesterStagePoc";
import { OneStepCloserNaruto, OSCN_FRAMES, OSCN_FPS } from "./videos/oneStepCloserNaruto/OneStepCloserNaruto";
import { EmilyArmstrongLinkinParkOriginV2Short, EML2_FRAMES, EML2_FPS } from "./videos/emilyArmstrongLinkinParkOriginV2/EmilyArmstrongLinkinParkOriginV2";
import { LinkinParkChesterTapeV2Short, CPT2_FRAMES, CPT2_FPS } from "./videos/linkinParkChesterTapeV2/LinkinParkChesterTapeV2";
import { ChesterShutUpTest, SUT_FRAMES, SUT_FPS } from "./videos/chesterShutUpTest/ChesterShutUpTest";
import { EmilySingerStoryV2Short, ESS2_FRAMES, ESS2_FPS } from "./videos/emilySingerStoryV2/EmilySingerStoryV2";
import { MikeMoreThanRapperV2Short, MMR2_FRAMES, MMR2_FPS } from "./videos/mikeMoreThanRapperV2/MikeMoreThanRapperV2";
import { BandRehearsalReunionV2Short, BRR2_FRAMES, BRR2_FPS } from "./videos/bandRehearsalReunionV2/BandRehearsalReunionV2";
import { BandCrawlingChorusShow, BCCS_FRAMES, BCCS_FPS } from "./videos/bandCrawlingChorusShow/BandCrawlingChorusShow";
import { BandCrawlingChorusShowV2, BCCS2_FRAMES, BCCS2_FPS } from "./videos/bandCrawlingChorusShow/BandCrawlingChorusShowV2";
import { BandEmptinessMachineEmily, BEME_FRAMES, BEME_FPS } from "./videos/bandEmptinessMachineEmily/BandEmptinessMachineEmily";
import { BtsCuriosity1Debut, BCD1_FRAMES, BCD1_FPS } from "./videos/btsCuriosity1Debut/BtsCuriosity1Debut";
import { BtsCuriosity2ArmyKindness, BCD2_FRAMES, BCD2_FPS } from "./videos/btsCuriosity2ArmyKindness/BtsCuriosity2ArmyKindness";
import { BtsCuriosity3PurpleOcean, BCD3_FRAMES, BCD3_FPS } from "./videos/btsCuriosity3PurpleOcean/BtsCuriosity3PurpleOcean";
import { BtsCuriosity4Records, BCD4_FRAMES, BCD4_FPS } from "./videos/btsCuriosity4Records/BtsCuriosity4Records";
import { BtsCuriosity5IPurpleYou, BCD5_FRAMES, BCD5_FPS } from "./videos/btsCuriosity5IPurpleYou/BtsCuriosity5IPurpleYou";
import { FresnoShowDesdeQuando, FSDQ_FRAMES, FSDQ_FPS } from "./videos/fresnoShowDesdeQuando/FresnoShowDesdeQuando";
import { FresnoShowAlguemQueTeFazSorrir, FSAQ_FRAMES, FSAQ_FPS } from "./videos/fresnoShowAlguemQueTeFazSorrir/FresnoShowAlguemQueTeFazSorrir";
import { BobMarleyCuriosity2Football, BMC2_FRAMES, BMC2_FPS } from "./videos/bobMarleyCuriosity2Football/BobMarleyCuriosity2Football";
import { BobMarleyCuriosity3ThreeLittleBirds, BMC3_FRAMES, BMC3_FPS } from "./videos/bobMarleyCuriosity3ThreeLittleBirds/BobMarleyCuriosity3ThreeLittleBirds";
import { BobMarleyShowBuffaloSoldier, BMSBS_FRAMES, BMSBS_FPS } from "./videos/bobMarleyShowBuffaloSoldier/BobMarleyShowBuffaloSoldier";
import { BobMarleyStoryNoWomanNoCry, BMNW_FRAMES, BMNW_FPS } from "./videos/bobMarleyStoryNoWomanNoCry/BobMarleyStoryNoWomanNoCry";
import { BobMarleyStoryLoveMessage, BMLM_FRAMES, BMLM_FPS } from "./videos/bobMarleyStoryLoveMessage/BobMarleyStoryLoveMessage";
import { SkylabStory1FakeDeath, SKY1_FRAMES, SKY1_FPS } from "./videos/skylabStory1FakeDeath/SkylabStory1FakeDeath";
import { SkylabStory2JoSoares, SKY2_FRAMES, SKY2_FPS } from "./videos/skylabStory2JoSoares/SkylabStory2JoSoares";
import { SkylabStory3Snoring, SKY3_FRAMES, SKY3_FPS } from "./videos/skylabStory3Snoring/SkylabStory3Snoring";
import { GtaSaGroveStreetParody, GTA_FRAMES, GTA_FPS } from "./videos/gtaSaGroveStreetParody/GtaSaGroveStreetParody";
import { DragonBallGtCuriosity, DBGT_CURIOSITY_FRAMES, DBGT_CURIOSITY_FPS } from "./videos/dragonBallGtCuriosity/DragonBallGtCuriosity";
import { DragonBallGtCuriosityV2, DBGT_CURIOSITY_V2_FPS, DBGT_CURIOSITY_V2_FRAMES } from "./videos/dragonBallGtCuriosityV2/DragonBallGtCuriosityV2";
import { DragonBallGtGokuCriancaCuriosity, DBGT_GOKU_CRIANCA_FPS, DBGT_GOKU_CRIANCA_FRAMES } from "./videos/dragonBallGtGokuCrianca/DragonBallGtGokuCriancaCuriosity";
import { GokuMotoReels, GOKU_MOTO_FPS, GOKU_MOTO_FRAMES } from "./videos/gokuMotoReels/GokuMotoReels";
import { GokuLendaMangaAnime, GOKU_LENDA_FPS, GOKU_LENDA_FRAMES } from "./videos/gokuLendaMangaAnime/GokuLendaMangaAnime";
import { GokuOrigemParte1, GOKU_ORIGEM1_FPS, GOKU_ORIGEM1_FRAMES } from "./videos/gokuOrigemParte1/GokuOrigemParte1";
import { GokuOrigemParte2, GOKU_ORIGEM2_FPS, GOKU_ORIGEM2_FRAMES } from "./videos/gokuOrigemParte2/GokuOrigemParte2";
import { GokuOrigemParte3, GOKU_ORIGEM3_FPS, GOKU_ORIGEM3_FRAMES } from "./videos/gokuOrigemParte3/GokuOrigemParte3";
import { GokuOrigemParte4, GOKU_ORIGEM4_FPS, GOKU_ORIGEM4_FRAMES } from "./videos/gokuOrigemParte4/GokuOrigemParte4";
import { LinkinParkFormationV2Short, LPF2_FRAMES, LPF2_FPS } from "./videos/linkinParkFormationV2/LinkinParkFormationV2";
import { OneMoreLightTributeV2Short, OML2_FRAMES, OML2_FPS } from "./videos/oneMoreLightTributeV2/OneMoreLightTributeV2";
import { ChesterAccidentProneV2Short, CAP2_FRAMES, CAP2_FPS } from "./videos/chesterAccidentProneV2/ChesterAccidentProneV2";
import { ChesterTattoosIdentity, CTI_FRAMES, CTI_FPS } from "./videos/chesterTattoosIdentity/ChesterTattoosIdentity";
import { LpDjJoeHahnOrigin, LPDJ_FRAMES, LPDJ_FPS } from "./videos/lpDjJoeHahnOrigin/LpDjJoeHahnOrigin";
import { LpNewDivideBillion, LP_NEW_DIVIDE_FRAMES, LP_NEW_DIVIDE_FPS } from "./videos/lpNewDivideBillion/LpNewDivideBillion";
import { LpInTheEndRefrain, LP_ITE_FRAMES, LP_ITE_FPS } from "./videos/lpInTheEndRefrain/LpInTheEndRefrain";
import { GameplayFarmStory, GFS_FRAMES, GFS_FPS } from "./videos/gameplayFarmStory/GameplayFarmStory";
import { BrasilChuvaEnergia, BCE_FPS, BCE_FRAMES } from "./videos/brasilChuvaEnergia/BrasilChuvaEnergia";
import { LinhasNoMapa01PaisDentroDeOutro, LNM01_FPS, LNM01_FRAMES } from "./videos/linhasNoMapa01PaisDentroDeOutro/LinhasNoMapa01PaisDentroDeOutro";
import { LinhasNoMapa01PaisDentroDeOutroAmbiente, LNM01A_FPS, LNM01A_FRAMES } from "./videos/linhasNoMapa01PaisDentroDeOutro/LinhasNoMapa01PaisDentroDeOutroAmbiente";
import { LinhasNoMapa02FronteiraLinhaReta, LNM02_FPS, LNM02_FRAMES } from "./videos/linhasNoMapa02FronteiraLinhaReta/LinhasNoMapa02FronteiraLinhaReta";
import { LinhasNoMapa02FronteiraLinhaRetaAmbiente, LNM02A_FPS, LNM02A_FRAMES } from "./videos/linhasNoMapa02FronteiraLinhaReta/LinhasNoMapa02FronteiraLinhaRetaAmbiente";
import { LinhasNoMapa03FusoHorarioBrasil, LNM03_FPS, LNM03_FRAMES } from "./videos/linhasNoMapa03FusoHorarioBrasil/LinhasNoMapa03FusoHorarioBrasil";
import { LinhasNoMapa03FusoHorarioBrasilAmbiente, LNM03A_FPS, LNM03A_FRAMES } from "./videos/linhasNoMapa03FusoHorarioBrasil/LinhasNoMapa03FusoHorarioBrasilAmbiente";
import { LinhasNoMapa04RiosFronteira, LNM04_FPS, LNM04_FRAMES } from "./videos/linhasNoMapa04RiosFronteira/LinhasNoMapa04RiosFronteira";
import { LinhasNoMapa04RiosFronteiraAmbiente, LNM04A_FPS, LNM04A_FRAMES } from "./videos/linhasNoMapa04RiosFronteira/LinhasNoMapa04RiosFronteiraAmbiente";
import { LinhasNoMapa05MapaMundiEngana, LNM05_FPS, LNM05_FRAMES } from "./videos/linhasNoMapa05MapaMundiEngana/LinhasNoMapa05MapaMundiEngana";
import { LinhasNoMapa05MapaMundiEnganaAmbiente, LNM05A_FPS, LNM05A_FRAMES } from "./videos/linhasNoMapa05MapaMundiEngana/LinhasNoMapa05MapaMundiEnganaAmbiente";
import { LinhasNoMapa06PaisesSemSaidaMar, LNM06_FPS, LNM06_FRAMES } from "./videos/linhasNoMapa06PaisesSemSaidaMar/LinhasNoMapa06PaisesSemSaidaMar";
import { LinhasNoMapa06PaisesSemSaidaMarAmbiente, LNM06A_FPS, LNM06A_FRAMES } from "./videos/linhasNoMapa06PaisesSemSaidaMar/LinhasNoMapa06PaisesSemSaidaMarAmbiente";
import { LinhasNoMapa07ChileComprido, LNM07_FPS, LNM07_FRAMES } from "./videos/linhasNoMapa07ChileComprido/LinhasNoMapa07ChileComprido";
import { LinhasNoMapa07ChileCompridoAmbiente, LNM07A_FPS, LNM07A_FRAMES } from "./videos/linhasNoMapa07ChileComprido/LinhasNoMapa07ChileCompridoAmbiente";
import { LinhasNoMapa08PaisesMultiplasCapitais, LNM08_FPS, LNM08_FRAMES } from "./videos/linhasNoMapa08PaisesMultiplasCapitais/LinhasNoMapa08PaisesMultiplasCapitais";
import { LinhasNoMapa08PaisesMultiplasCapitaisAmbiente, LNM08A_FPS, LNM08A_FRAMES } from "./videos/linhasNoMapa08PaisesMultiplasCapitais/LinhasNoMapa08PaisesMultiplasCapitaisAmbiente";
import { LinhasNoMapa09BrasilFronteiras, LNM09_FPS, LNM09_FRAMES } from "./videos/linhasNoMapa09BrasilFronteiras/LinhasNoMapa09BrasilFronteiras";
import { LinhasNoMapa09BrasilFronteirasAmbiente, LNM09A_FPS, LNM09A_FRAMES } from "./videos/linhasNoMapa09BrasilFronteiras/LinhasNoMapa09BrasilFronteirasAmbiente";
import { LinhasNoMapa10BrasiliaCentro, LNM10_FPS, LNM10_FRAMES } from "./videos/linhasNoMapa10BrasiliaCentro/LinhasNoMapa10BrasiliaCentro";
import { LinhasNoMapa10BrasiliaCentroAmbiente, LNM10A_FPS, LNM10A_FRAMES } from "./videos/linhasNoMapa10BrasiliaCentro/LinhasNoMapa10BrasiliaCentroAmbiente";
import { LinhasNoMapa11NoronhaLonge, LNM11_FPS, LNM11_FRAMES } from "./videos/linhasNoMapa11NoronhaLonge/LinhasNoMapa11NoronhaLonge";
import { LinhasNoMapa11NoronhaLongeAmbiente, LNM11A_FPS, LNM11A_FRAMES } from "./videos/linhasNoMapa11NoronhaLonge/LinhasNoMapa11NoronhaLongeAmbiente";
import { LinhasNoMapa12MonteCaburaiNorte, LNM12_FPS, LNM12_FRAMES } from "./videos/linhasNoMapa12MonteCaburaiNorte/LinhasNoMapa12MonteCaburaiNorte";
import { LinhasNoMapa12MonteCaburaiNorteAmbiente, LNM12A_FPS, LNM12A_FRAMES } from "./videos/linhasNoMapa12MonteCaburaiNorte/LinhasNoMapa12MonteCaburaiNorteAmbiente";
import { LinhasNoMapa13AlascaEua, LNM13_FPS, LNM13_FRAMES } from "./videos/linhasNoMapa13AlascaEua/LinhasNoMapa13AlascaEua";
import { LinhasNoMapa13AlascaEuaAmbiente, LNM13A_FPS, LNM13A_FRAMES } from "./videos/linhasNoMapa13AlascaEua/LinhasNoMapa13AlascaEuaAmbiente";
import { LinhasNoMapa14CanalPanama, LNM14_FPS, LNM14_FRAMES } from "./videos/linhasNoMapa14CanalPanama/LinhasNoMapa14CanalPanama";
import { LinhasNoMapa14CanalPanamaAmbiente, LNM14A_FPS, LNM14A_FRAMES } from "./videos/linhasNoMapa14CanalPanama/LinhasNoMapa14CanalPanamaAmbiente";
import { LinhasNoMapa15RussiaDoisContinentes, LNM15_FPS, LNM15_FRAMES } from "./videos/linhasNoMapa15RussiaDoisContinentes/LinhasNoMapa15RussiaDoisContinentes";
import { LinhasNoMapa15RussiaDoisContinentesAmbiente, LNM15A_FPS, LNM15A_FRAMES } from "./videos/linhasNoMapa15RussiaDoisContinentes/LinhasNoMapa15RussiaDoisContinentesAmbiente";
import { LinhasNoMapa16EquadorNome, LNM16_FPS, LNM16_FRAMES } from "./videos/linhasNoMapa16EquadorNome/LinhasNoMapa16EquadorNome";
import { LinhasNoMapa16EquadorNomeAmbiente, LNM16A_FPS, LNM16A_FRAMES } from "./videos/linhasNoMapa16EquadorNome/LinhasNoMapa16EquadorNomeAmbiente";
import { RevengeDrama01, RD01_FPS, RD01_FRAMES } from "./videos/revengeDrama01/RevengeDrama01";
import { RevengeDrama02, RD02_FPS, RD02_FRAMES } from "./videos/revengeDrama02/RevengeDrama02";
import { RevengeDrama03, RD03_FPS, RD03_FRAMES } from "./videos/revengeDrama03/RevengeDrama03";
import { TerryBogardSf1, TERRY_SF1_FPS, TERRY_SF1_FRAMES } from "./videos/terryBogardSf1/TerryBogardSf1";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ChesterStagePoc"
        component={ChesterStagePoc}
        fps={CHESTER_STAGE_POC_FPS}
        durationInFrames={CHESTER_STAGE_POC_DURATION}
        width={1080}
        height={1920}
      />
      <Composition
        id="OneMoreLightStoryShort"
        component={OneMoreLightStoryShort}
        fps={OMLS_FPS}
        durationInFrames={OMLS_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="OneStepCloserNarutoShort"
        component={OneStepCloserNaruto}
        fps={OSCN_FPS}
        durationInFrames={OSCN_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="EmilyArmstrongLinkinParkOriginV2Short"
        component={EmilyArmstrongLinkinParkOriginV2Short}
        fps={EML2_FPS}
        durationInFrames={EML2_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinkinParkChesterTapeV2Short"
        component={LinkinParkChesterTapeV2Short}
        fps={CPT2_FPS}
        durationInFrames={CPT2_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChesterShutUpTest"
        component={ChesterShutUpTest}
        fps={SUT_FPS}
        durationInFrames={SUT_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChesterTattoosIdentityShort"
        component={ChesterTattoosIdentity}
        fps={CTI_FPS}
        durationInFrames={CTI_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LpDjJoeHahnOriginShort"
        component={LpDjJoeHahnOrigin}
        fps={LPDJ_FPS}
        durationInFrames={LPDJ_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LpNewDivideBillionShort"
        component={LpNewDivideBillion}
        fps={LP_NEW_DIVIDE_FPS}
        durationInFrames={LP_NEW_DIVIDE_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LpInTheEndRefrainShort"
        component={LpInTheEndRefrain}
        fps={LP_ITE_FPS}
        durationInFrames={LP_ITE_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="GameplayFarmStoryShort"
        component={GameplayFarmStory}
        fps={GFS_FPS}
        durationInFrames={GFS_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="BrasilChuvaEnergiaShort"
        component={BrasilChuvaEnergia}
        fps={BCE_FPS}
        durationInFrames={BCE_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa01PaisDentroDeOutroShort"
        component={LinhasNoMapa01PaisDentroDeOutro}
        fps={LNM01_FPS}
        durationInFrames={LNM01_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa01PaisDentroDeOutroAmbienteShort"
        component={LinhasNoMapa01PaisDentroDeOutroAmbiente}
        fps={LNM01A_FPS}
        durationInFrames={LNM01A_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa02FronteiraLinhaRetaShort"
        component={LinhasNoMapa02FronteiraLinhaReta}
        fps={LNM02_FPS}
        durationInFrames={LNM02_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa02FronteiraLinhaRetaAmbienteShort"
        component={LinhasNoMapa02FronteiraLinhaRetaAmbiente}
        fps={LNM02A_FPS}
        durationInFrames={LNM02A_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa03FusoHorarioBrasilShort"
        component={LinhasNoMapa03FusoHorarioBrasil}
        fps={LNM03_FPS}
        durationInFrames={LNM03_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa03FusoHorarioBrasilAmbienteShort"
        component={LinhasNoMapa03FusoHorarioBrasilAmbiente}
        fps={LNM03A_FPS}
        durationInFrames={LNM03A_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa04RiosFronteiraShort"
        component={LinhasNoMapa04RiosFronteira}
        fps={LNM04_FPS}
        durationInFrames={LNM04_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa04RiosFronteiraAmbienteShort"
        component={LinhasNoMapa04RiosFronteiraAmbiente}
        fps={LNM04A_FPS}
        durationInFrames={LNM04A_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa05MapaMundiEnganaShort"
        component={LinhasNoMapa05MapaMundiEngana}
        fps={LNM05_FPS}
        durationInFrames={LNM05_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa05MapaMundiEnganaAmbienteShort"
        component={LinhasNoMapa05MapaMundiEnganaAmbiente}
        fps={LNM05A_FPS}
        durationInFrames={LNM05A_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa06PaisesSemSaidaMarShort"
        component={LinhasNoMapa06PaisesSemSaidaMar}
        fps={LNM06_FPS}
        durationInFrames={LNM06_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa06PaisesSemSaidaMarAmbienteShort"
        component={LinhasNoMapa06PaisesSemSaidaMarAmbiente}
        fps={LNM06A_FPS}
        durationInFrames={LNM06A_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa07ChileCompridoShort"
        component={LinhasNoMapa07ChileComprido}
        fps={LNM07_FPS}
        durationInFrames={LNM07_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa07ChileCompridoAmbienteShort"
        component={LinhasNoMapa07ChileCompridoAmbiente}
        fps={LNM07A_FPS}
        durationInFrames={LNM07A_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa08PaisesMultiplasCapitaisShort"
        component={LinhasNoMapa08PaisesMultiplasCapitais}
        fps={LNM08_FPS}
        durationInFrames={LNM08_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa08PaisesMultiplasCapitaisAmbienteShort"
        component={LinhasNoMapa08PaisesMultiplasCapitaisAmbiente}
        fps={LNM08A_FPS}
        durationInFrames={LNM08A_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa09BrasilFronteirasShort"
        component={LinhasNoMapa09BrasilFronteiras}
        fps={LNM09_FPS}
        durationInFrames={LNM09_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa09BrasilFronteirasAmbienteShort"
        component={LinhasNoMapa09BrasilFronteirasAmbiente}
        fps={LNM09A_FPS}
        durationInFrames={LNM09A_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa10BrasiliaCentroShort"
        component={LinhasNoMapa10BrasiliaCentro}
        fps={LNM10_FPS}
        durationInFrames={LNM10_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa10BrasiliaCentroAmbienteShort"
        component={LinhasNoMapa10BrasiliaCentroAmbiente}
        fps={LNM10A_FPS}
        durationInFrames={LNM10A_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa11NoronhaLongeShort"
        component={LinhasNoMapa11NoronhaLonge}
        fps={LNM11_FPS}
        durationInFrames={LNM11_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa11NoronhaLongeAmbienteShort"
        component={LinhasNoMapa11NoronhaLongeAmbiente}
        fps={LNM11A_FPS}
        durationInFrames={LNM11A_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa12MonteCaburaiNorteShort"
        component={LinhasNoMapa12MonteCaburaiNorte}
        fps={LNM12_FPS}
        durationInFrames={LNM12_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa12MonteCaburaiNorteAmbienteShort"
        component={LinhasNoMapa12MonteCaburaiNorteAmbiente}
        fps={LNM12A_FPS}
        durationInFrames={LNM12A_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa13AlascaEuaShort"
        component={LinhasNoMapa13AlascaEua}
        fps={LNM13_FPS}
        durationInFrames={LNM13_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa13AlascaEuaAmbienteShort"
        component={LinhasNoMapa13AlascaEuaAmbiente}
        fps={LNM13A_FPS}
        durationInFrames={LNM13A_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa14CanalPanamaShort"
        component={LinhasNoMapa14CanalPanama}
        fps={LNM14_FPS}
        durationInFrames={LNM14_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa14CanalPanamaAmbienteShort"
        component={LinhasNoMapa14CanalPanamaAmbiente}
        fps={LNM14A_FPS}
        durationInFrames={LNM14A_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa15RussiaDoisContinentesShort"
        component={LinhasNoMapa15RussiaDoisContinentes}
        fps={LNM15_FPS}
        durationInFrames={LNM15_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa15RussiaDoisContinentesAmbienteShort"
        component={LinhasNoMapa15RussiaDoisContinentesAmbiente}
        fps={LNM15A_FPS}
        durationInFrames={LNM15A_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa16EquadorNomeShort"
        component={LinhasNoMapa16EquadorNome}
        fps={LNM16_FPS}
        durationInFrames={LNM16_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinhasNoMapa16EquadorNomeAmbienteShort"
        component={LinhasNoMapa16EquadorNomeAmbiente}
        fps={LNM16A_FPS}
        durationInFrames={LNM16A_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="EmilySingerStoryV2Short"
        component={EmilySingerStoryV2Short}
        fps={ESS2_FPS}
        durationInFrames={ESS2_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="MikeMoreThanRapperV2Short"
        component={MikeMoreThanRapperV2Short}
        fps={MMR2_FPS}
        durationInFrames={MMR2_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="BandRehearsalReunionV2Short"
        component={BandRehearsalReunionV2Short}
        fps={BRR2_FPS}
        durationInFrames={BRR2_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="BandCrawlingChorusShow"
        component={BandCrawlingChorusShow}
        fps={BCCS_FPS}
        durationInFrames={BCCS_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="BandCrawlingChorusShowV2"
        component={BandCrawlingChorusShowV2}
        fps={BCCS2_FPS}
        durationInFrames={BCCS2_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="BandEmptinessMachineEmily"
        component={BandEmptinessMachineEmily}
        fps={BEME_FPS}
        durationInFrames={BEME_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="BtsCuriosity1Debut"
        component={BtsCuriosity1Debut}
        fps={BCD1_FPS}
        durationInFrames={BCD1_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="BtsCuriosity2ArmyKindness"
        component={BtsCuriosity2ArmyKindness}
        fps={BCD2_FPS}
        durationInFrames={BCD2_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="BtsCuriosity3PurpleOcean"
        component={BtsCuriosity3PurpleOcean}
        fps={BCD3_FPS}
        durationInFrames={BCD3_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="BtsCuriosity4Records"
        component={BtsCuriosity4Records}
        fps={BCD4_FPS}
        durationInFrames={BCD4_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="BtsCuriosity5IPurpleYou"
        component={BtsCuriosity5IPurpleYou}
        fps={BCD5_FPS}
        durationInFrames={BCD5_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="FresnoShowDesdeQuando"
        component={FresnoShowDesdeQuando}
        fps={FSDQ_FPS}
        durationInFrames={FSDQ_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="FresnoShowAlguemQueTeFazSorrir"
        component={FresnoShowAlguemQueTeFazSorrir}
        fps={FSAQ_FPS}
        durationInFrames={FSAQ_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="BobMarleyCuriosity2Football"
        component={BobMarleyCuriosity2Football}
        fps={BMC2_FPS}
        durationInFrames={BMC2_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="BobMarleyCuriosity3ThreeLittleBirds"
        component={BobMarleyCuriosity3ThreeLittleBirds}
        fps={BMC3_FPS}
        durationInFrames={BMC3_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="BobMarleyShowBuffaloSoldier"
        component={BobMarleyShowBuffaloSoldier}
        fps={BMSBS_FPS}
        durationInFrames={BMSBS_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="BobMarleyStoryNoWomanNoCry"
        component={BobMarleyStoryNoWomanNoCry}
        fps={BMNW_FPS}
        durationInFrames={BMNW_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="BobMarleyStoryLoveMessage"
        component={BobMarleyStoryLoveMessage}
        fps={BMLM_FPS}
        durationInFrames={BMLM_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition id="SkylabStory1FakeDeath" component={SkylabStory1FakeDeath} fps={SKY1_FPS} durationInFrames={SKY1_FRAMES} width={1080} height={1920} />
      <Composition id="SkylabStory2JoSoares" component={SkylabStory2JoSoares} fps={SKY2_FPS} durationInFrames={SKY2_FRAMES} width={1080} height={1920} />
      <Composition id="SkylabStory3Snoring" component={SkylabStory3Snoring} fps={SKY3_FPS} durationInFrames={SKY3_FRAMES} width={1080} height={1920} />
      <Composition id="GtaSaGroveStreetParody" component={GtaSaGroveStreetParody} fps={GTA_FPS} durationInFrames={GTA_FRAMES} width={1080} height={1920} />
      <Composition id="DragonBallGtCuriosity" component={DragonBallGtCuriosity} fps={DBGT_CURIOSITY_FPS} durationInFrames={DBGT_CURIOSITY_FRAMES} width={1080} height={1920} />
      <Composition id="DragonBallGtCuriosityV2" component={DragonBallGtCuriosityV2} fps={DBGT_CURIOSITY_V2_FPS} durationInFrames={DBGT_CURIOSITY_V2_FRAMES} width={1080} height={1920} />
      <Composition id="DragonBallGtGokuCriancaCuriosity" component={DragonBallGtGokuCriancaCuriosity} fps={DBGT_GOKU_CRIANCA_FPS} durationInFrames={DBGT_GOKU_CRIANCA_FRAMES} width={1080} height={1920} />
      <Composition id="GokuMotoReels" component={GokuMotoReels} fps={GOKU_MOTO_FPS} durationInFrames={GOKU_MOTO_FRAMES} width={1080} height={1920} />
      <Composition id="GokuLendaMangaAnime" component={GokuLendaMangaAnime} fps={GOKU_LENDA_FPS} durationInFrames={GOKU_LENDA_FRAMES} width={1080} height={1920} />
      <Composition id="GokuOrigemParte1" component={GokuOrigemParte1} fps={GOKU_ORIGEM1_FPS} durationInFrames={GOKU_ORIGEM1_FRAMES} width={1080} height={1920} />
      <Composition id="GokuOrigemParte2" component={GokuOrigemParte2} fps={GOKU_ORIGEM2_FPS} durationInFrames={GOKU_ORIGEM2_FRAMES} width={1080} height={1920} />
      <Composition id="GokuOrigemParte3" component={GokuOrigemParte3} fps={GOKU_ORIGEM3_FPS} durationInFrames={GOKU_ORIGEM3_FRAMES} width={1080} height={1920} />
      <Composition id="GokuOrigemParte4" component={GokuOrigemParte4} fps={GOKU_ORIGEM4_FPS} durationInFrames={GOKU_ORIGEM4_FRAMES} width={1080} height={1920} />
      <Composition
        id="LinkinParkFormationV2Short"
        component={LinkinParkFormationV2Short}
        fps={LPF2_FPS}
        durationInFrames={LPF2_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="OneMoreLightTributeV2Short"
        component={OneMoreLightTributeV2Short}
        fps={OML2_FPS}
        durationInFrames={OML2_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChesterAccidentProneV2Short"
        component={ChesterAccidentProneV2Short}
        fps={CAP2_FPS}
        durationInFrames={CAP2_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="MendigagemDigitalSegueAiShort"
        component={MendigagemDigitalSegueAiShort}
        fps={MDSA_FPS}
        durationInFrames={MDSA_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinkinParkEmilyFirstIntroductionShort"
        component={LinkinParkEmilyFirstIntroductionShort}
        fps={LPEI_FPS}
        durationInFrames={LPEI_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="EmilyArmstrongLinkinParkOriginShort"
        component={EmilyArmstrongLinkinParkOriginShort}
        fps={EML_FPS}
        durationInFrames={EML_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="BreakingTheHabitOriginShort"
        component={BreakingTheHabitOriginShort}
        fps={BTH_FPS}
        durationInFrames={BTH_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinkinParkOneMoreLightShort"
        component={LinkinParkOneMoreLightShort}
        fps={OML_FPS}
        durationInFrames={OML_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinkinParkChesterTapeShort"
        component={LinkinParkChesterTapeShort}
        fps={CHESTER_TAPE_FPS}
        durationInFrames={CHESTER_TAPE_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="MikeShinodaShort"
        component={MikeShinoda}
        fps={MIKE_FPS}
        durationInFrames={MIKE_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChesterCrawlingShort"
        component={ChesterCrawling}
        fps={CHESTER_CRAWL_FPS}
        durationInFrames={CHESTER_CRAWL_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChesterCrawlingChorusDemo"
        component={ChesterCrawlingChorusDemo}
        fps={CHESTER_CRAWLING_DEMO_FPS}
        durationInFrames={CHESTER_CRAWLING_DEMO_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="Chester3dChibiDemo"
        component={Chester3dChibiDemo}
        fps={CHESTER_3D_DEMO_FPS}
        durationInFrames={CHESTER_3D_DEMO_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="Mike3dChibiDemo"
        component={Mike3dChibiDemo}
        fps={MIKE_3D_DEMO_FPS}
        durationInFrames={MIKE_3D_DEMO_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinkinParkHistoriaGeracao"
        component={LinkinParkHistoriaGeracao}
        fps={LP_HIST_FPS}
        durationInFrames={LP_HIST_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="GalinheiroSeguro3d"
        component={GalinheiroSeguro3d}
        fps={GALINHEIRO_FPS}
        durationInFrames={GALINHEIRO_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinkinParkJayzShort"
        component={LinkinParkJayz}
        fps={JAYZ_FPS}
        durationInFrames={JAYZ_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinkinParkCrawlingShort"
        component={LinkinParkCrawling}
        fps={CRAWL_FPS}
        durationInFrames={CRAWL_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinkinParkAnthemShort"
        component={LinkinParkAnthem}
        fps={LP_FPS}
        durationInFrames={LP_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinkinParkAnthemV2SvgShort"
        component={LinkinParkAnthemV2Svg}
        fps={LPAV2_FPS}
        durationInFrames={LPAV2_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinkinParkDirecaoSeriaShort"
        component={LinkinParkDirecaoSeria}
        fps={LPDS_FPS}
        durationInFrames={LPDS_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="LinkinParkInTheEndChorusShort"
        component={LinkinParkInTheEndChorus}
        fps={LPITE_FPS}
        durationInFrames={LPITE_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="MulekeDeVilaShort"
        component={MulekeDeVila}
        fps={MULEKE_FPS}
        durationInFrames={MULEKE_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="QueenStadiumShort"
        component={QueenStadium}
        fps={QUEEN_FPS}
        durationInFrames={QUEEN_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="GatoBanheiro"
        component={GatoBanheiro}
        fps={GATO_FPS}
        durationInFrames={GATO_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="JimiShort"
        component={JimiShort}
        fps={30}
        durationInFrames={JIMI_DURATION}
        width={1080}
        height={1920}
      />
      <Composition
        id="Jimi3DShort"
        component={Jimi3DShort}
        fps={30}
        durationInFrames={JIMI3D_DURATION}
        width={1080}
        height={1920}
      />
      <Composition
        id="BridgeShort"
        component={BridgeShort}
        fps={30}
        durationInFrames={BRIDGE_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="RevengeDrama01CirurgiaResort"
        component={RevengeDrama01}
        fps={RD01_FPS}
        durationInFrames={RD01_FRAMES}
        width={1920}
        height={1080}
      />
      <Composition
        id="RevengeDrama02Formatura15Anos"
        component={RevengeDrama02}
        fps={RD02_FPS}
        durationInFrames={RD02_FRAMES}
        width={1920}
        height={1080}
      />
      <Composition
        id="RevengeDrama03CasaImperialMarta"
        component={RevengeDrama03}
        fps={RD03_FPS}
        durationInFrames={RD03_FRAMES}
        width={1920}
        height={1080}
      />
      <Composition
        id="TerryBogardSf1"
        component={TerryBogardSf1}
        fps={TERRY_SF1_FPS}
        durationInFrames={TERRY_SF1_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="Scene"
        component={Scene}
        fps={30}
        durationInFrames={300}
        width={1280}
        height={720}
        schema={myCompSchema}
        defaultProps={{
          deviceType: "phone",
          phoneColor: "rgb(110, 152, 191)" as const,
          baseScale: 1,
          mediaMetadata: null,
          videoSrc: null,
        }}
        calculateMetadata={async ({ props }) => {
          const videoSrc =
            props.deviceType === "phone"
              ? staticFile("phone.mp4")
              : staticFile("tablet.mp4");

          const mediaMetadata = await getMediaMetadata(videoSrc);

          return {
            props: {
              ...props,
              mediaMetadata,
              videoSrc,
            },
          };
        }}
      />
    </>
  );
};



