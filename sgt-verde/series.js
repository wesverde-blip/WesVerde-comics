const episodeFiles = {
  1: [
    "ep01_sgtv_expectmetotalk.jpg",
    "ep02_bootknifeescape.jpg",
    "ep03_explode_int-CFB.jpg",
    "ep04_cfb_origins1.jpg",
    "ep05_cfb_origins2.jpg",
    "ep06_initselfdestruct.jpg",
    "ep07_epicbattle.jpg",
    "ep08_reacquantaince.jpg",
    "ep09_verdenotdead.jpg",
    "ep10_grandescape.jpg",
    "ep11_pm-changingreq.jpg",
    "ep12_ohjesus.jpg",
    "ep13_whatugonnado.jpg",
    "ep14_gasstationbomb.jpg",
    "ep15_sonofab.jpg",
    "ep16_setthisplaceonfire.jpg",
    "ep17_gotasidekick.jpg",
    "ep18_entertripod.jpg",
    "ep19_tripodbattle01.jpg",
    "ep20_tripodbattle02.jpg",
    "ep21_loose-ends.jpg",
    "ep22_sgtverdewillreturn.jpg"
  ],
  2: [
    "ep201_mydatewthepresdaughter.jpg",
    "ep202_retirement.jpg",
    "ep203_entertracy.jpg",
    "ep204_paroledenied.jpg",
    "ep205_visitinghours.jpg",
    "ep206_thatsmrcatfishbird.jpg",
    "ep207_prisonbreak.jpg",
    "ep208_deathbynewspaper.jpg",
    "ep209_vehiclularzombieslaughter.jpg",
    "ep210_weneedtotalk.jpg",
    "ep211_letsmakeadeal.jpg",
    "ep212_missmeyet.jpg",
    "ep213_partners.jpg",
    "ep214_oncemoreuntothebreach.jpg",
    "ep215_nostripclubforverde.jpg",
    "ep216_iwillnevertalk.jpg",
    "ep217_umitwasntme.jpg",
    "ep218_itsatrap.jpg",
    "ep219_outofthefryingpan.jpg",
    "ep220_andintothefire.jpg",
    "ep221_goodhitnowrun.jpg",
    "ep222_wehaveunfinishedbusiness.jpg",
    "ep223_ouch.jpg",
    "ep224_hesprollyfine.jpg",
    "ep225_iswearihadsomethingforthis.jpg",
    "ep226_imlistening.jpg",
    "ep227_imintrouble.jpg",
    "ep228_yeahyougotme.jpg",
    "ep229_letsdothisagain.jpg",
    "ep230_thatsmyboy.jpg"
  ],
  3: [
    "ep301_interrogation.jpg",
    "ep302_clowningaround.jpg",
    "ep303_no1offender.jpg",
    "ep304_inactiveroster.jpg",
    "ep305_welcometomyhell.jpg",
    "ep306_saddrinking.jpg",
    "ep307_agentsgonedark.jpg",
    "ep308_weneedthreebears.jpg",
    "ep309_heisreallybig.jpg",
    "ep310_interrogationover.jpg",
    "ep311_knownassociates.jpg",
    "ep312_notmyfault.jpg",
    "ep313_worsethanthat.jpg",
    "ep314_robofreakingnazizombies.jpg",
    "ep315_nosalenorefund.jpg",
    "ep316_wehavebeenfound.jpg",
    "ep317_shitgetsreal.jpg",
    "ep318_onasombernote.jpg",
    "ep319_candyassday.jpg",
    "ep320_makingslides.jpg",
    "ep321_yourenotgoingtolikeit.jpg",
    "ep322_thiswillwork.jpg",
    "ep323_violenceistheanswer.jpg",
    "EP324_weforgotthequestion.jpg",
    "ep325_clearthefirngline.jpg",
    "ep326_brownnoseofhonor.jpg",
    "ep327_untilwemeetagain.jpg",
    "ep328_bluehairtrigger.jpg"
  ],
  4: [
    "sgt_verde_401.jpg",
    "sgt_verde_402.jpg",
    "sgt_verde_403.jpg",
    "sgt_verde_404.jpg",
    "sgt_verde_405.jpg",
    "sgt_verde_406.jpg",
    "sgt_verde_407.jpg",
    "sgt_verde_408.jpg",
    "sgt_verde_409.jpg",
    "sgt_verde_410.jpg"
  ]
};

const seriesNumber = Number(document.body.dataset.series);
const episodeList = document.querySelector("#episode-list");
const files = episodeFiles[seriesNumber];

if (files && episodeList) {
  const episodes = files.map((file) => {
    const episodeNumber = file.match(/(?:ep|verde_)(\d+)/i)?.[1];
    if (!episodeNumber) {
      throw new Error(`Could not read episode number from ${file}`);
    }

    const article = document.createElement("article");
    article.className = "episode-page";

    const heading = document.createElement("h2");
    heading.textContent = `Episode ${episodeNumber}`;

    const image = document.createElement("img");
    image.src = `../../comics/sgt-verde/series-${seriesNumber}/${file}`;
    image.alt = `Sgt Verde: Zombie Slayer, Series ${seriesNumber}, Episode ${episodeNumber}`;
    image.loading = "lazy";
    image.decoding = "async";

    article.append(heading, image);
    return article;
  });

  episodeList.replaceChildren(...episodes);
}
