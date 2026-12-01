/**
 * Flashcard Fight - Battle Arena Core (T-01)
 */

// 1. Distinct Boss Encounter Roster - Retro Pixel Dragons (T-17)
const BOSSES = [
  {
    id: "inferno-drake",
    name: "Inferno Drake",
    svg: `
      <svg viewBox="0 0 43 42" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
<rect x="19" y="0" width="1" height="1" fill="#010103"/>
<rect x="20" y="0" width="1" height="1" fill="#010101"/>
<rect x="21" y="0" width="1" height="1" fill="#000001"/>
<rect x="24" y="0" width="2" height="1" fill="#000002"/>
<rect x="19" y="1" width="1" height="1" fill="#010106"/>
<rect x="20" y="1" width="1" height="1" fill="#84582f"/>
<rect x="21" y="1" width="1" height="1" fill="#c19258"/>
<rect x="22" y="1" width="1" height="1" fill="#010204"/>
<rect x="24" y="1" width="1" height="1" fill="#010005"/>
<rect x="25" y="1" width="1" height="1" fill="#84592c"/>
<rect x="26" y="1" width="1" height="1" fill="#010102"/>
<rect x="20" y="2" width="1" height="1" fill="#000005"/>
<rect x="21" y="2" width="1" height="1" fill="#85572d"/>
<rect x="22" y="2" width="1" height="1" fill="#bc9352"/>
<rect x="23" y="2" width="1" height="1" fill="#000102"/>
<rect x="24" y="2" width="1" height="1" fill="#000002"/>
<rect x="25" y="2" width="1" height="1" fill="#010104"/>
<rect x="26" y="2" width="1" height="1" fill="#85582f"/>
<rect x="27" y="2" width="1" height="1" fill="#060200"/>
<rect x="14" y="3" width="1" height="1" fill="#0c0c0f"/>
<rect x="21" y="3" width="1" height="1" fill="#000100"/>
<rect x="22" y="3" width="1" height="1" fill="#84582e"/>
<rect x="23" y="3" width="1" height="1" fill="#bc9256"/>
<rect x="24" y="3" width="1" height="1" fill="#020000"/>
<rect x="25" y="3" width="1" height="1" fill="#010002"/>
<rect x="26" y="3" width="2" height="1" fill="#000000"/>
<rect x="28" y="3" width="1" height="1" fill="#010002"/>
<rect x="13" y="4" width="1" height="1" fill="#030303"/>
<rect x="14" y="4" width="1" height="1" fill="#b9925b"/>
<rect x="15" y="4" width="1" height="1" fill="#020202"/>
<rect x="21" y="4" width="1" height="1" fill="#000100"/>
<rect x="22" y="4" width="1" height="1" fill="#84582e"/>
<rect x="23" y="4" width="1" height="1" fill="#83582b"/>
<rect x="24" y="4" width="1" height="1" fill="#275829"/>
<rect x="25" y="4" width="1" height="1" fill="#83ad45"/>
<rect x="26" y="4" width="2" height="1" fill="#83ae43"/>
<rect x="28" y="4" width="1" height="1" fill="#50892d"/>
<rect x="29" y="4" width="1" height="1" fill="#010a00"/>
<rect x="5" y="5" width="1" height="1" fill="#0a0a0a"/>
<rect x="6" y="5" width="6" height="1" fill="#010101"/>
<rect x="12" y="5" width="1" height="1" fill="#010a00"/>
<rect x="13" y="5" width="1" height="1" fill="#528a2c"/>
<rect x="14" y="5" width="1" height="1" fill="#b99353"/>
<rect x="15" y="5" width="1" height="1" fill="#020202"/>
<rect x="18" y="5" width="1" height="1" fill="#000000"/>
<rect x="19" y="5" width="1" height="1" fill="#000002"/>
<rect x="20" y="5" width="1" height="1" fill="#010003"/>
<rect x="21" y="5" width="1" height="1" fill="#020002"/>
<rect x="22" y="5" width="1" height="1" fill="#000105"/>
<rect x="23" y="5" width="1" height="1" fill="#265a2a"/>
<rect x="24" y="5" width="1" height="1" fill="#4c8c2e"/>
<rect x="25" y="5" width="1" height="1" fill="#275a29"/>
<rect x="26" y="5" width="1" height="1" fill="#265b2c"/>
<rect x="27" y="5" width="1" height="1" fill="#4e8b2f"/>
<rect x="28" y="5" width="1" height="1" fill="#81b248"/>
<rect x="29" y="5" width="1" height="1" fill="#4d8c26"/>
<rect x="30" y="5" width="1" height="1" fill="#0b1e08"/>
<rect x="31" y="5" width="1" height="1" fill="#cecece"/>
<rect x="2" y="6" width="1" height="1" fill="#030304"/>
<rect x="3" y="6" width="1" height="1" fill="#010104"/>
<rect x="4" y="6" width="1" height="1" fill="#000101"/>
<rect x="5" y="6" width="1" height="1" fill="#508b35"/>
<rect x="6" y="6" width="1" height="1" fill="#4f8b2e"/>
<rect x="7" y="6" width="3" height="1" fill="#4f8b2f"/>
<rect x="10" y="6" width="1" height="1" fill="#4d8d2d"/>
<rect x="11" y="6" width="1" height="1" fill="#4c8c2c"/>
<rect x="12" y="6" width="1" height="1" fill="#4d8b2e"/>
<rect x="13" y="6" width="1" height="1" fill="#4e8c2c"/>
<rect x="14" y="6" width="1" height="1" fill="#4d882b"/>
<rect x="15" y="6" width="1" height="1" fill="#000101"/>
<rect x="16" y="6" width="2" height="1" fill="#000102"/>
<rect x="18" y="6" width="1" height="1" fill="#235929"/>
<rect x="19" y="6" width="1" height="1" fill="#020004"/>
<rect x="20" y="6" width="1" height="1" fill="#84572c"/>
<rect x="21" y="6" width="1" height="1" fill="#85572b"/>
<rect x="22" y="6" width="1" height="1" fill="#265a2b"/>
<rect x="23" y="6" width="1" height="1" fill="#508e27"/>
<rect x="24" y="6" width="1" height="1" fill="#4d8c2d"/>
<rect x="25" y="6" width="1" height="1" fill="#245b2a"/>
<rect x="26" y="6" width="1" height="1" fill="#b99453"/>
<rect x="27" y="6" width="1" height="1" fill="#2b5a2b"/>
<rect x="28" y="6" width="1" height="1" fill="#81af4c"/>
<rect x="29" y="6" width="1" height="1" fill="#80b048"/>
<rect x="30" y="6" width="1" height="1" fill="#15270c"/>
<rect x="31" y="6" width="1" height="1" fill="#cdcecc"/>
<rect x="1" y="7" width="1" height="1" fill="#020202"/>
<rect x="2" y="7" width="1" height="1" fill="#4d8c2d"/>
<rect x="3" y="7" width="1" height="1" fill="#4d8c2e"/>
<rect x="4" y="7" width="1" height="1" fill="#4c8d2a"/>
<rect x="5" y="7" width="1" height="1" fill="#7c5c2c"/>
<rect x="6" y="7" width="2" height="1" fill="#84592d"/>
<rect x="8" y="7" width="1" height="1" fill="#835a2d"/>
<rect x="9" y="7" width="1" height="1" fill="#835a2b"/>
<rect x="10" y="7" width="1" height="1" fill="#655e30"/>
<rect x="11" y="7" width="1" height="1" fill="#245a2a"/>
<rect x="12" y="7" width="1" height="1" fill="#255b24"/>
<rect x="13" y="7" width="1" height="1" fill="#4c8d2e"/>
<rect x="14" y="7" width="1" height="1" fill="#4e8a2c"/>
<rect x="15" y="7" width="1" height="1" fill="#020002"/>
<rect x="16" y="7" width="3" height="1" fill="#265a2a"/>
<rect x="19" y="7" width="1" height="1" fill="#26592a"/>
<rect x="20" y="7" width="1" height="1" fill="#010103"/>
<rect x="21" y="7" width="1" height="1" fill="#020004"/>
<rect x="22" y="7" width="1" height="1" fill="#4b8d30"/>
<rect x="23" y="7" width="1" height="1" fill="#4b8c32"/>
<rect x="24" y="7" width="1" height="1" fill="#4d8d2d"/>
<rect x="25" y="7" width="1" height="1" fill="#4b8c2d"/>
<rect x="26" y="7" width="1" height="1" fill="#fadf8e"/>
<rect x="27" y="7" width="1" height="1" fill="#0b0a07"/>
<rect x="28" y="7" width="1" height="1" fill="#528837"/>
<rect x="29" y="7" width="1" height="1" fill="#80b046"/>
<rect x="30" y="7" width="1" height="1" fill="#84af44"/>
<rect x="31" y="7" width="1" height="1" fill="#293a21"/>
<rect x="32" y="7" width="1" height="1" fill="#959395"/>
<rect x="2" y="8" width="1" height="1" fill="#020507"/>
<rect x="3" y="8" width="1" height="1" fill="#020100"/>
<rect x="4" y="8" width="1" height="1" fill="#b59559"/>
<rect x="5" y="8" width="1" height="1" fill="#bb9354"/>
<rect x="6" y="8" width="2" height="1" fill="#bc9252"/>
<rect x="8" y="8" width="1" height="1" fill="#bb9350"/>
<rect x="9" y="8" width="1" height="1" fill="#a2783f"/>
<rect x="10" y="8" width="1" height="1" fill="#82592d"/>
<rect x="11" y="8" width="1" height="1" fill="#715f2e"/>
<rect x="12" y="8" width="1" height="1" fill="#275829"/>
<rect x="13" y="8" width="1" height="1" fill="#265c29"/>
<rect x="14" y="8" width="1" height="1" fill="#4e8831"/>
<rect x="15" y="8" width="1" height="1" fill="#020002"/>
<rect x="16" y="8" width="3" height="1" fill="#265a2a"/>
<rect x="19" y="8" width="1" height="1" fill="#26592a"/>
<rect x="20" y="8" width="1" height="1" fill="#000002"/>
<rect x="21" y="8" width="1" height="1" fill="#010102"/>
<rect x="22" y="8" width="1" height="1" fill="#020105"/>
<rect x="23" y="8" width="1" height="1" fill="#4b8f2b"/>
<rect x="24" y="8" width="1" height="1" fill="#4d8d2d"/>
<rect x="25" y="8" width="1" height="1" fill="#4d8c2d"/>
<rect x="26" y="8" width="1" height="1" fill="#4e8d2d"/>
<rect x="27" y="8" width="1" height="1" fill="#4b8e29"/>
<rect x="28" y="8" width="1" height="1" fill="#7cb341"/>
<rect x="29" y="8" width="1" height="1" fill="#81af42"/>
<rect x="30" y="8" width="1" height="1" fill="#84af44"/>
<rect x="31" y="8" width="1" height="1" fill="#83af49"/>
<rect x="32" y="8" width="1" height="1" fill="#4e6434"/>
<rect x="33" y="8" width="1" height="1" fill="#656664"/>
<rect x="40" y="8" width="1" height="1" fill="#d34119"/>
<rect x="4" y="9" width="1" height="1" fill="#090b0a"/>
<rect x="5" y="9" width="1" height="1" fill="#b69362"/>
<rect x="6" y="9" width="2" height="1" fill="#bc9353"/>
<rect x="8" y="9" width="1" height="1" fill="#bc9354"/>
<rect x="9" y="9" width="1" height="1" fill="#a37942"/>
<rect x="10" y="9" width="1" height="1" fill="#675d31"/>
<rect x="11" y="9" width="1" height="1" fill="#3b5324"/>
<rect x="12" y="9" width="1" height="1" fill="#755f36"/>
<rect x="13" y="9" width="1" height="1" fill="#265a29"/>
<rect x="14" y="9" width="1" height="1" fill="#4e892e"/>
<rect x="15" y="9" width="1" height="1" fill="#040001"/>
<rect x="16" y="9" width="2" height="1" fill="#265a2a"/>
<rect x="18" y="9" width="1" height="1" fill="#28592b"/>
<rect x="19" y="9" width="1" height="1" fill="#000101"/>
<rect x="20" y="9" width="1" height="1" fill="#845a2f"/>
<rect x="21" y="9" width="1" height="1" fill="#010000"/>
<rect x="22" y="9" width="1" height="1" fill="#27582d"/>
<rect x="23" y="9" width="1" height="1" fill="#265b26"/>
<rect x="24" y="9" width="1" height="1" fill="#b99455"/>
<rect x="25" y="9" width="1" height="1" fill="#4e8c2c"/>
<rect x="26" y="9" width="1" height="1" fill="#4d8d2d"/>
<rect x="27" y="9" width="1" height="1" fill="#81af45"/>
<rect x="28" y="9" width="1" height="1" fill="#83af46"/>
<rect x="29" y="9" width="1" height="1" fill="#84af46"/>
<rect x="30" y="9" width="1" height="1" fill="#578d28"/>
<rect x="31" y="9" width="1" height="1" fill="#73a942"/>
<rect x="32" y="9" width="1" height="1" fill="#83ae47"/>
<rect x="33" y="9" width="1" height="1" fill="#60783b"/>
<rect x="34" y="9" width="1" height="1" fill="#3e3e3e"/>
<rect x="38" y="9" width="1" height="1" fill="#d2431c"/>
<rect x="5" y="10" width="1" height="1" fill="#0f0908"/>
<rect x="6" y="10" width="1" height="1" fill="#b49465"/>
<rect x="7" y="10" width="1" height="1" fill="#bc9353"/>
<rect x="8" y="10" width="1" height="1" fill="#956f3a"/>
<rect x="9" y="10" width="1" height="1" fill="#5c5727"/>
<rect x="10" y="10" width="1" height="1" fill="#475727"/>
<rect x="11" y="10" width="1" height="1" fill="#805c2f"/>
<rect x="12" y="10" width="1" height="1" fill="#795e33"/>
<rect x="13" y="10" width="1" height="1" fill="#275929"/>
<rect x="14" y="10" width="1" height="1" fill="#4d892f"/>
<rect x="15" y="10" width="1" height="1" fill="#010101"/>
<rect x="16" y="10" width="3" height="1" fill="#265a2a"/>
<rect x="19" y="10" width="1" height="1" fill="#29572b"/>
<rect x="20" y="10" width="1" height="1" fill="#050005"/>
<rect x="21" y="10" width="1" height="1" fill="#27592d"/>
<rect x="22" y="10" width="1" height="1" fill="#285829"/>
<rect x="23" y="10" width="1" height="1" fill="#b59559"/>
<rect x="24" y="10" width="1" height="1" fill="#ba9353"/>
<rect x="25" y="10" width="1" height="1" fill="#b59551"/>
<rect x="26" y="10" width="1" height="1" fill="#020604"/>
<rect x="27" y="10" width="1" height="1" fill="#508931"/>
<rect x="28" y="10" width="1" height="1" fill="#4d8c2c"/>
<rect x="29" y="10" width="1" height="1" fill="#4d8d2a"/>
<rect x="30" y="10" width="1" height="1" fill="#4a8b2a"/>
<rect x="31" y="10" width="1" height="1" fill="#1a3016"/>
<rect x="32" y="10" width="1" height="1" fill="#536a3c"/>
<rect x="33" y="10" width="1" height="1" fill="#5d783c"/>
<rect x="34" y="10" width="1" height="1" fill="#40403e"/>
<rect x="39" y="10" width="1" height="1" fill="#d4431e"/>
<rect x="40" y="10" width="1" height="1" fill="#d64222"/>
<rect x="42" y="10" width="1" height="1" fill="#d9421f"/>
<rect x="5" y="11" width="1" height="1" fill="#0a0a0a"/>
<rect x="6" y="11" width="1" height="1" fill="#b49361"/>
<rect x="7" y="11" width="1" height="1" fill="#89642d"/>
<rect x="8" y="11" width="1" height="1" fill="#4e5625"/>
<rect x="9" y="11" width="1" height="1" fill="#4f562c"/>
<rect x="10" y="11" width="1" height="1" fill="#916d39"/>
<rect x="11" y="11" width="1" height="1" fill="#b88e57"/>
<rect x="12" y="11" width="1" height="1" fill="#795d33"/>
<rect x="13" y="11" width="1" height="1" fill="#255a29"/>
<rect x="14" y="11" width="1" height="1" fill="#235b23"/>
<rect x="15" y="11" width="1" height="1" fill="#548834"/>
<rect x="16" y="11" width="1" height="1" fill="#030502"/>
<rect x="17" y="11" width="1" height="1" fill="#26592b"/>
<rect x="18" y="11" width="1" height="1" fill="#28592a"/>
<rect x="19" y="11" width="1" height="1" fill="#000700"/>
<rect x="20" y="11" width="1" height="1" fill="#010103"/>
<rect x="21" y="11" width="1" height="1" fill="#255b2a"/>
<rect x="22" y="11" width="1" height="1" fill="#265a2a"/>
<rect x="23" y="11" width="1" height="1" fill="#0b0400"/>
<rect x="24" y="11" width="1" height="1" fill="#bb9356"/>
<rect x="25" y="11" width="1" height="1" fill="#bc9253"/>
<rect x="26" y="11" width="1" height="1" fill="#b9935f"/>
<rect x="27" y="11" width="1" height="1" fill="#070d00"/>
<rect x="28" y="11" width="2" height="1" fill="#010800"/>
<rect x="30" y="11" width="1" height="1" fill="#517e39"/>
<rect x="31" y="11" width="1" height="1" fill="#508a30"/>
<rect x="32" y="11" width="1" height="1" fill="#518a33"/>
<rect x="33" y="11" width="1" height="1" fill="#3a5e28"/>
<rect x="34" y="11" width="1" height="1" fill="#404040"/>
<rect x="37" y="11" width="1" height="1" fill="#c14227"/>
<rect x="39" y="11" width="1" height="1" fill="#d9410f"/>
<rect x="40" y="11" width="1" height="1" fill="#d84110"/>
<rect x="41" y="11" width="1" height="1" fill="#c23e1f"/>
<rect x="5" y="12" width="1" height="1" fill="#0a0a0a"/>
<rect x="6" y="12" width="1" height="1" fill="#b49361"/>
<rect x="7" y="12" width="1" height="1" fill="#505b26"/>
<rect x="8" y="12" width="1" height="1" fill="#595f2f"/>
<rect x="9" y="12" width="1" height="1" fill="#957841"/>
<rect x="10" y="12" width="1" height="1" fill="#ba9354"/>
<rect x="11" y="12" width="1" height="1" fill="#ad945b"/>
<rect x="12" y="12" width="1" height="1" fill="#365125"/>
<rect x="13" y="12" width="1" height="1" fill="#726235"/>
<rect x="14" y="12" width="1" height="1" fill="#2a5725"/>
<rect x="15" y="12" width="1" height="1" fill="#80b04c"/>
<rect x="16" y="12" width="1" height="1" fill="#020100"/>
<rect x="17" y="12" width="1" height="1" fill="#26592b"/>
<rect x="18" y="12" width="1" height="1" fill="#000801"/>
<rect x="19" y="12" width="1" height="1" fill="#7b5c30"/>
<rect x="20" y="12" width="1" height="1" fill="#010003"/>
<rect x="21" y="12" width="1" height="1" fill="#255b2a"/>
<rect x="22" y="12" width="1" height="1" fill="#265a2a"/>
<rect x="23" y="12" width="1" height="1" fill="#2b582e"/>
<rect x="24" y="12" width="1" height="1" fill="#080500"/>
<rect x="25" y="12" width="1" height="1" fill="#ba9451"/>
<rect x="26" y="12" width="1" height="1" fill="#bc9352"/>
<rect x="27" y="12" width="1" height="1" fill="#b59765"/>
<rect x="28" y="12" width="1" height="1" fill="#b69462"/>
<rect x="29" y="12" width="1" height="1" fill="#b69460"/>
<rect x="30" y="12" width="1" height="1" fill="#252011"/>
<rect x="31" y="12" width="2" height="1" fill="#000a00"/>
<rect x="33" y="12" width="1" height="1" fill="#000601"/>
<rect x="34" y="12" width="1" height="1" fill="#404040"/>
<rect x="38" y="12" width="1" height="1" fill="#be4223"/>
<rect x="39" y="12" width="1" height="1" fill="#d54110"/>
<rect x="40" y="12" width="1" height="1" fill="#fda736"/>
<rect x="41" y="12" width="1" height="1" fill="#d44013"/>
<rect x="5" y="13" width="1" height="1" fill="#0a0a0a"/>
<rect x="6" y="13" width="1" height="1" fill="#425a31"/>
<rect x="7" y="13" width="1" height="1" fill="#646134"/>
<rect x="8" y="13" width="1" height="1" fill="#9e7c4a"/>
<rect x="9" y="13" width="1" height="1" fill="#b59151"/>
<rect x="10" y="13" width="1" height="1" fill="#bc9353"/>
<rect x="11" y="13" width="1" height="1" fill="#a7955e"/>
<rect x="12" y="13" width="1" height="1" fill="#2e5624"/>
<rect x="13" y="13" width="1" height="1" fill="#815a30"/>
<rect x="14" y="13" width="1" height="1" fill="#6b6237"/>
<rect x="15" y="13" width="1" height="1" fill="#336624"/>
<rect x="16" y="13" width="1" height="1" fill="#819e5a"/>
<rect x="17" y="13" width="1" height="1" fill="#09140c"/>
<rect x="18" y="13" width="1" height="1" fill="#010101"/>
<rect x="19" y="13" width="1" height="1" fill="#845a31"/>
<rect x="20" y="13" width="1" height="1" fill="#000003"/>
<rect x="21" y="13" width="1" height="1" fill="#4b8438"/>
<rect x="22" y="13" width="1" height="1" fill="#265a29"/>
<rect x="23" y="13" width="1" height="1" fill="#245b2b"/>
<rect x="24" y="13" width="1" height="1" fill="#715539"/>
<rect x="25" y="13" width="1" height="1" fill="#302316"/>
<rect x="26" y="13" width="2" height="1" fill="#322318"/>
<rect x="28" y="13" width="1" height="1" fill="#312216"/>
<rect x="29" y="13" width="1" height="1" fill="#b89362"/>
<rect x="30" y="13" width="1" height="1" fill="#a9885b"/>
<rect x="31" y="13" width="1" height="1" fill="#a58a5d"/>
<rect x="32" y="13" width="1" height="1" fill="#5c4e3f"/>
<rect x="33" y="13" width="1" height="1" fill="#595e5f"/>
<rect x="34" y="13" width="1" height="1" fill="#e8cdcb"/>
<rect x="35" y="13" width="1" height="1" fill="#c65b46"/>
<rect x="36" y="13" width="1" height="1" fill="#c65b45"/>
<rect x="37" y="13" width="1" height="1" fill="#c45b43"/>
<rect x="38" y="13" width="1" height="1" fill="#d54314"/>
<rect x="39" y="13" width="1" height="1" fill="#f99e33"/>
<rect x="40" y="13" width="1" height="1" fill="#fbad28"/>
<rect x="41" y="13" width="1" height="1" fill="#d84013"/>
<rect x="42" y="13" width="1" height="1" fill="#c65b4a"/>
<rect x="5" y="14" width="1" height="1" fill="#0a0a0a"/>
<rect x="6" y="14" width="1" height="1" fill="#142616"/>
<rect x="7" y="14" width="1" height="1" fill="#2d2a1b"/>
<rect x="8" y="14" width="1" height="1" fill="#493723"/>
<rect x="9" y="14" width="1" height="1" fill="#846b47"/>
<rect x="10" y="14" width="1" height="1" fill="#bc9353"/>
<rect x="11" y="14" width="1" height="1" fill="#a7955a"/>
<rect x="12" y="14" width="1" height="1" fill="#2c5422"/>
<rect x="13" y="14" width="1" height="1" fill="#aa814c"/>
<rect x="14" y="14" width="1" height="1" fill="#ab834f"/>
<rect x="15" y="14" width="1" height="1" fill="#635c2d"/>
<rect x="16" y="14" width="1" height="1" fill="#46782f"/>
<rect x="17" y="14" width="1" height="1" fill="#658242"/>
<rect x="18" y="14" width="1" height="1" fill="#020107"/>
<rect x="19" y="14" width="1" height="1" fill="#37241b"/>
<rect x="20" y="14" width="1" height="1" fill="#204025"/>
<rect x="21" y="14" width="1" height="1" fill="#4c8b2b"/>
<rect x="22" y="14" width="1" height="1" fill="#427e31"/>
<rect x="23" y="14" width="1" height="1" fill="#245928"/>
<rect x="24" y="14" width="1" height="1" fill="#835a2c"/>
<rect x="25" y="14" width="1" height="1" fill="#60452b"/>
<rect x="26" y="14" width="1" height="1" fill="#020002"/>
<rect x="27" y="14" width="1" height="1" fill="#bbbbbb"/>
<rect x="28" y="14" width="1" height="1" fill="#bcbab5"/>
<rect x="29" y="14" width="1" height="1" fill="#4d402c"/>
<rect x="30" y="14" width="1" height="1" fill="#4d3d29"/>
<rect x="31" y="14" width="1" height="1" fill="#4d3e29"/>
<rect x="32" y="14" width="1" height="1" fill="#8b8278"/>
<rect x="33" y="14" width="1" height="1" fill="#cfd0cd"/>
<rect x="35" y="14" width="1" height="1" fill="#ebb69b"/>
<rect x="36" y="14" width="1" height="1" fill="#d0410b"/>
<rect x="37" y="14" width="1" height="1" fill="#ec8a27"/>
<rect x="38" y="14" width="1" height="1" fill="#edad68"/>
<rect x="39" y="14" width="1" height="1" fill="#facf66"/>
<rect x="40" y="14" width="1" height="1" fill="#faae24"/>
<rect x="41" y="14" width="1" height="1" fill="#ee8a29"/>
<rect x="42" y="14" width="1" height="1" fill="#d93f10"/>
<rect x="5" y="15" width="1" height="1" fill="#888888"/>
<rect x="6" y="15" width="2" height="1" fill="#8a8a8a"/>
<rect x="8" y="15" width="1" height="1" fill="#888a8a"/>
<rect x="9" y="15" width="1" height="1" fill="#7f7c73"/>
<rect x="10" y="15" width="1" height="1" fill="#816746"/>
<rect x="11" y="15" width="1" height="1" fill="#a5965a"/>
<rect x="12" y="15" width="1" height="1" fill="#2a541c"/>
<rect x="13" y="15" width="1" height="1" fill="#bc9353"/>
<rect x="14" y="15" width="1" height="1" fill="#bc9254"/>
<rect x="15" y="15" width="1" height="1" fill="#9d743d"/>
<rect x="16" y="15" width="1" height="1" fill="#525929"/>
<rect x="17" y="15" width="1" height="1" fill="#558936"/>
<rect x="18" y="15" width="1" height="1" fill="#4f6231"/>
<rect x="19" y="15" width="1" height="1" fill="#000003"/>
<rect x="20" y="15" width="1" height="1" fill="#265a28"/>
<rect x="21" y="15" width="1" height="1" fill="#4c8c2c"/>
<rect x="22" y="15" width="1" height="1" fill="#4d8d2d"/>
<rect x="23" y="15" width="1" height="1" fill="#53562f"/>
<rect x="24" y="15" width="1" height="1" fill="#9e7340"/>
<rect x="25" y="15" width="1" height="1" fill="#9f7441"/>
<rect x="26" y="15" width="1" height="1" fill="#010004"/>
<rect x="29" y="15" width="1" height="1" fill="#888888"/>
<rect x="30" y="15" width="2" height="1" fill="#8a8a8a"/>
<rect x="32" y="15" width="1" height="1" fill="#cacaca"/>
<rect x="36" y="15" width="1" height="1" fill="#d0947a"/>
<rect x="37" y="15" width="1" height="1" fill="#e47d22"/>
<rect x="38" y="15" width="1" height="1" fill="#f4c95d"/>
<rect x="39" y="15" width="1" height="1" fill="#fadf8d"/>
<rect x="40" y="15" width="1" height="1" fill="#f6c458"/>
<rect x="41" y="15" width="1" height="1" fill="#fdac25"/>
<rect x="42" y="15" width="1" height="1" fill="#d93f14"/>
<rect x="9" y="16" width="1" height="1" fill="#afafb2"/>
<rect x="10" y="16" width="1" height="1" fill="#675d54"/>
<rect x="11" y="16" width="1" height="1" fill="#84764f"/>
<rect x="12" y="16" width="1" height="1" fill="#264126"/>
<rect x="13" y="16" width="1" height="1" fill="#927648"/>
<rect x="14" y="16" width="1" height="1" fill="#90764b"/>
<rect x="15" y="16" width="1" height="1" fill="#937648"/>
<rect x="16" y="16" width="1" height="1" fill="#966b3d"/>
<rect x="17" y="16" width="1" height="1" fill="#46582c"/>
<rect x="18" y="16" width="1" height="1" fill="#6d9b41"/>
<rect x="19" y="16" width="1" height="1" fill="#212d1c"/>
<rect x="20" y="16" width="1" height="1" fill="#346a2d"/>
<rect x="21" y="16" width="1" height="1" fill="#4d8d2c"/>
<rect x="22" y="16" width="1" height="1" fill="#4d8d2d"/>
<rect x="23" y="16" width="1" height="1" fill="#936b3c"/>
<rect x="24" y="16" width="2" height="1" fill="#ae834c"/>
<rect x="26" y="16" width="1" height="1" fill="#010004"/>
<rect x="37" y="16" width="1" height="1" fill="#c77a53"/>
<rect x="38" y="16" width="1" height="1" fill="#f08f29"/>
<rect x="39" y="16" width="1" height="1" fill="#f6d36c"/>
<rect x="40" y="16" width="1" height="1" fill="#f6d171"/>
<rect x="41" y="16" width="1" height="1" fill="#ee9027"/>
<rect x="42" y="16" width="1" height="1" fill="#cb7955"/>
<rect x="10" y="17" width="1" height="1" fill="#cdcdcd"/>
<rect x="11" y="17" width="1" height="1" fill="#0a0a0c"/>
<rect x="12" y="17" width="3" height="1" fill="#323234"/>
<rect x="15" y="17" width="1" height="1" fill="#34322f"/>
<rect x="16" y="17" width="1" height="1" fill="#aa8e5e"/>
<rect x="17" y="17" width="1" height="1" fill="#745636"/>
<rect x="18" y="17" width="1" height="1" fill="#26572c"/>
<rect x="19" y="17" width="1" height="1" fill="#488634"/>
<rect x="20" y="17" width="1" height="1" fill="#548f2c"/>
<rect x="21" y="17" width="1" height="1" fill="#56902d"/>
<rect x="22" y="17" width="1" height="1" fill="#4e8d2e"/>
<rect x="23" y="17" width="1" height="1" fill="#b99351"/>
<rect x="24" y="17" width="1" height="1" fill="#89602e"/>
<rect x="25" y="17" width="1" height="1" fill="#8a602d"/>
<rect x="26" y="17" width="1" height="1" fill="#010103"/>
<rect x="38" y="17" width="1" height="1" fill="#d4410f"/>
<rect x="39" y="17" width="1" height="1" fill="#faa12f"/>
<rect x="40" y="17" width="1" height="1" fill="#fca030"/>
<rect x="41" y="17" width="1" height="1" fill="#ca563f"/>
<rect x="10" y="18" width="1" height="1" fill="#cccccc"/>
<rect x="11" y="18" width="1" height="1" fill="#2c2c2c"/>
<rect x="16" y="18" width="1" height="1" fill="#0a0001"/>
<rect x="17" y="18" width="1" height="1" fill="#010100"/>
<rect x="18" y="18" width="1" height="1" fill="#265929"/>
<rect x="19" y="18" width="1" height="1" fill="#255b22"/>
<rect x="20" y="18" width="1" height="1" fill="#81af45"/>
<rect x="21" y="18" width="1" height="1" fill="#87a954"/>
<rect x="22" y="18" width="1" height="1" fill="#4d8b31"/>
<rect x="23" y="18" width="1" height="1" fill="#bb9453"/>
<rect x="24" y="18" width="2" height="1" fill="#bc9353"/>
<rect x="26" y="18" width="1" height="1" fill="#0f0305"/>
<rect x="38" y="18" width="1" height="1" fill="#bd3b19"/>
<rect x="39" y="18" width="1" height="1" fill="#bd3a1d"/>
<rect x="40" y="18" width="1" height="1" fill="#bf3b20"/>
<rect x="15" y="19" width="1" height="1" fill="#080103"/>
<rect x="16" y="19" width="1" height="1" fill="#7d5d3e"/>
<rect x="17" y="19" width="1" height="1" fill="#010300"/>
<rect x="18" y="19" width="1" height="1" fill="#2c562d"/>
<rect x="19" y="19" width="1" height="1" fill="#4c8c2e"/>
<rect x="20" y="19" width="1" height="1" fill="#82b046"/>
<rect x="21" y="19" width="1" height="1" fill="#010100"/>
<rect x="22" y="19" width="1" height="1" fill="#4e8c2d"/>
<rect x="23" y="19" width="1" height="1" fill="#bb9357"/>
<rect x="24" y="19" width="3" height="1" fill="#bc9256"/>
<rect x="27" y="19" width="1" height="1" fill="#070501"/>
<rect x="14" y="20" width="1" height="1" fill="#050102"/>
<rect x="15" y="20" width="1" height="1" fill="#815932"/>
<rect x="16" y="20" width="1" height="1" fill="#010102"/>
<rect x="17" y="20" width="1" height="1" fill="#26582e"/>
<rect x="18" y="20" width="1" height="1" fill="#000200"/>
<rect x="19" y="20" width="1" height="1" fill="#4d8d2e"/>
<rect x="20" y="20" width="1" height="1" fill="#508c32"/>
<rect x="21" y="20" width="1" height="1" fill="#010102"/>
<rect x="22" y="20" width="1" height="1" fill="#538937"/>
<rect x="23" y="20" width="1" height="1" fill="#815a2c"/>
<rect x="24" y="20" width="3" height="1" fill="#835727"/>
<rect x="27" y="20" width="1" height="1" fill="#050200"/>
<rect x="14" y="21" width="1" height="1" fill="#090203"/>
<rect x="15" y="21" width="1" height="1" fill="#815839"/>
<rect x="16" y="21" width="1" height="1" fill="#010600"/>
<rect x="17" y="21" width="1" height="1" fill="#26592a"/>
<rect x="18" y="21" width="1" height="1" fill="#020002"/>
<rect x="19" y="21" width="1" height="1" fill="#4d8c30"/>
<rect x="20" y="21" width="1" height="1" fill="#235c22"/>
<rect x="21" y="21" width="1" height="1" fill="#020402"/>
<rect x="22" y="21" width="1" height="1" fill="#010400"/>
<rect x="23" y="21" width="1" height="1" fill="#b89459"/>
<rect x="24" y="21" width="3" height="1" fill="#bc9355"/>
<rect x="27" y="21" width="1" height="1" fill="#090503"/>
<rect x="28" y="21" width="1" height="1" fill="#000301"/>
<rect x="13" y="22" width="1" height="1" fill="#080007"/>
<rect x="14" y="22" width="1" height="1" fill="#7e5933"/>
<rect x="15" y="22" width="1" height="1" fill="#000301"/>
<rect x="16" y="22" width="1" height="1" fill="#265a28"/>
<rect x="17" y="22" width="1" height="1" fill="#265a29"/>
<rect x="18" y="22" width="1" height="1" fill="#010003"/>
<rect x="19" y="22" width="1" height="1" fill="#4e8a30"/>
<rect x="20" y="22" width="1" height="1" fill="#4a8c31"/>
<rect x="21" y="22" width="1" height="1" fill="#80ad48"/>
<rect x="22" y="22" width="1" height="1" fill="#82af44"/>
<rect x="23" y="22" width="1" height="1" fill="#030704"/>
<rect x="24" y="22" width="1" height="1" fill="#b59557"/>
<rect x="25" y="22" width="1" height="1" fill="#bc9451"/>
<rect x="26" y="22" width="1" height="1" fill="#bb9251"/>
<rect x="27" y="22" width="1" height="1" fill="#070403"/>
<rect x="28" y="22" width="1" height="1" fill="#528839"/>
<rect x="29" y="22" width="1" height="1" fill="#030d02"/>
<rect x="12" y="23" width="1" height="1" fill="#0b0401"/>
<rect x="13" y="23" width="1" height="1" fill="#805a36"/>
<rect x="14" y="23" width="1" height="1" fill="#010502"/>
<rect x="15" y="23" width="1" height="1" fill="#255c25"/>
<rect x="16" y="23" width="1" height="1" fill="#4e8b2e"/>
<rect x="17" y="23" width="1" height="1" fill="#245b24"/>
<rect x="18" y="23" width="1" height="1" fill="#030201"/>
<rect x="19" y="23" width="1" height="1" fill="#27582a"/>
<rect x="20" y="23" width="1" height="1" fill="#24592b"/>
<rect x="21" y="23" width="1" height="1" fill="#25592c"/>
<rect x="22" y="23" width="1" height="1" fill="#4e8c2d"/>
<rect x="23" y="23" width="1" height="1" fill="#83ad43"/>
<rect x="24" y="23" width="1" height="1" fill="#000003"/>
<rect x="25" y="23" width="1" height="1" fill="#86592b"/>
<rect x="26" y="23" width="1" height="1" fill="#84592e"/>
<rect x="27" y="23" width="1" height="1" fill="#050204"/>
<rect x="28" y="23" width="1" height="1" fill="#29572d"/>
<rect x="29" y="23" width="1" height="1" fill="#4f8c34"/>
<rect x="30" y="23" width="1" height="1" fill="#0c1a08"/>
<rect x="31" y="23" width="1" height="1" fill="#cecece"/>
<rect x="12" y="24" width="1" height="1" fill="#030000"/>
<rect x="13" y="24" width="1" height="1" fill="#030201"/>
<rect x="14" y="24" width="1" height="1" fill="#255c29"/>
<rect x="15" y="24" width="1" height="1" fill="#4d8c2e"/>
<rect x="16" y="24" width="1" height="1" fill="#4d8c30"/>
<rect x="17" y="24" width="1" height="1" fill="#4d8c2c"/>
<rect x="18" y="24" width="1" height="1" fill="#255829"/>
<rect x="19" y="24" width="1" height="1" fill="#000002"/>
<rect x="20" y="24" width="1" height="1" fill="#020002"/>
<rect x="21" y="24" width="1" height="1" fill="#010003"/>
<rect x="22" y="24" width="1" height="1" fill="#4d8b2e"/>
<rect x="23" y="24" width="1" height="1" fill="#4f8a2f"/>
<rect x="24" y="24" width="1" height="1" fill="#000003"/>
<rect x="25" y="24" width="1" height="1" fill="#bd9355"/>
<rect x="26" y="24" width="1" height="1" fill="#bd9353"/>
<rect x="27" y="24" width="1" height="1" fill="#080504"/>
<rect x="28" y="24" width="1" height="1" fill="#2c562d"/>
<rect x="29" y="24" width="1" height="1" fill="#4f8b35"/>
<rect x="30" y="24" width="1" height="1" fill="#0c1c08"/>
<rect x="31" y="24" width="1" height="1" fill="#cecece"/>
<rect x="10" y="25" width="1" height="1" fill="#cdcdcd"/>
<rect x="11" y="25" width="1" height="1" fill="#1c0e08"/>
<rect x="12" y="25" width="1" height="1" fill="#805a3b"/>
<rect x="13" y="25" width="1" height="1" fill="#010400"/>
<rect x="14" y="25" width="1" height="1" fill="#4d8c2d"/>
<rect x="15" y="25" width="1" height="1" fill="#4d8d2d"/>
<rect x="16" y="25" width="1" height="1" fill="#4d8c2c"/>
<rect x="17" y="25" width="1" height="1" fill="#4e8c30"/>
<rect x="18" y="25" width="1" height="1" fill="#4d8c2e"/>
<rect x="19" y="25" width="1" height="1" fill="#265b2e"/>
<rect x="20" y="25" width="1" height="1" fill="#855929"/>
<rect x="21" y="25" width="1" height="1" fill="#020102"/>
<rect x="22" y="25" width="1" height="1" fill="#bc9257"/>
<rect x="23" y="25" width="1" height="1" fill="#000100"/>
<rect x="24" y="25" width="1" height="1" fill="#020003"/>
<rect x="25" y="25" width="1" height="1" fill="#bd9457"/>
<rect x="26" y="25" width="1" height="1" fill="#ba9255"/>
<rect x="27" y="25" width="1" height="1" fill="#0a0605"/>
<rect x="28" y="25" width="1" height="1" fill="#b7965b"/>
<rect x="29" y="25" width="1" height="1" fill="#0c0604"/>
<rect x="30" y="25" width="1" height="1" fill="#020201"/>
<rect x="31" y="25" width="1" height="1" fill="#cccccc"/>
<rect x="9" y="26" width="1" height="1" fill="#949494"/>
<rect x="10" y="26" width="1" height="1" fill="#291c15"/>
<rect x="11" y="26" width="1" height="1" fill="#765936"/>
<rect x="12" y="26" width="1" height="1" fill="#010b03"/>
<rect x="13" y="26" width="1" height="1" fill="#4d8e2e"/>
<rect x="14" y="26" width="1" height="1" fill="#4d8c2d"/>
<rect x="15" y="26" width="1" height="1" fill="#4e8c2b"/>
<rect x="16" y="26" width="1" height="1" fill="#84af44"/>
<rect x="17" y="26" width="1" height="1" fill="#020101"/>
<rect x="18" y="26" width="1" height="1" fill="#4a8d2c"/>
<rect x="19" y="26" width="1" height="1" fill="#805a2c"/>
<rect x="20" y="26" width="1" height="1" fill="#835a2d"/>
<rect x="21" y="26" width="1" height="1" fill="#865929"/>
<rect x="22" y="26" width="1" height="1" fill="#000303"/>
<rect x="23" y="26" width="1" height="1" fill="#030102"/>
<rect x="24" y="26" width="1" height="1" fill="#835a30"/>
<rect x="25" y="26" width="1" height="1" fill="#83592c"/>
<rect x="26" y="26" width="1" height="1" fill="#010006"/>
<rect x="28" y="26" width="1" height="1" fill="#050507"/>
<rect x="29" y="26" width="1" height="1" fill="#020203"/>
<rect x="9" y="27" width="1" height="1" fill="#949494"/>
<rect x="10" y="27" width="1" height="1" fill="#2d1c15"/>
<rect x="11" y="27" width="1" height="1" fill="#755838"/>
<rect x="12" y="27" width="1" height="1" fill="#010600"/>
<rect x="13" y="27" width="1" height="1" fill="#265a28"/>
<rect x="14" y="27" width="1" height="1" fill="#4c8d2e"/>
<rect x="15" y="27" width="1" height="1" fill="#84ae44"/>
<rect x="16" y="27" width="2" height="1" fill="#84af44"/>
<rect x="18" y="27" width="1" height="1" fill="#020104"/>
<rect x="19" y="27" width="1" height="1" fill="#84582d"/>
<rect x="20" y="27" width="1" height="1" fill="#bc9353"/>
<rect x="21" y="27" width="1" height="1" fill="#bc9352"/>
<rect x="22" y="27" width="2" height="1" fill="#bc9353"/>
<rect x="24" y="27" width="1" height="1" fill="#bd9252"/>
<rect x="25" y="27" width="1" height="1" fill="#bc9450"/>
<rect x="26" y="27" width="1" height="1" fill="#010104"/>
<rect x="9" y="28" width="1" height="1" fill="#939392"/>
<rect x="10" y="28" width="1" height="1" fill="#000005"/>
<rect x="11" y="28" width="1" height="1" fill="#071208"/>
<rect x="12" y="28" width="1" height="1" fill="#2c5731"/>
<rect x="13" y="28" width="1" height="1" fill="#010304"/>
<rect x="14" y="28" width="1" height="1" fill="#4d8b2f"/>
<rect x="15" y="28" width="1" height="1" fill="#4c8c2e"/>
<rect x="16" y="28" width="2" height="1" fill="#84af44"/>
<rect x="18" y="28" width="1" height="1" fill="#4e8c2c"/>
<rect x="19" y="28" width="1" height="1" fill="#000003"/>
<rect x="20" y="28" width="1" height="1" fill="#84572e"/>
<rect x="21" y="28" width="1" height="1" fill="#ba9251"/>
<rect x="22" y="28" width="2" height="1" fill="#bc9352"/>
<rect x="24" y="28" width="1" height="1" fill="#bd9252"/>
<rect x="25" y="28" width="1" height="1" fill="#010207"/>
<rect x="26" y="28" width="1" height="1" fill="#030101"/>
<rect x="8" y="29" width="1" height="1" fill="#676665"/>
<rect x="9" y="29" width="1" height="1" fill="#473127"/>
<rect x="10" y="29" width="1" height="1" fill="#654c31"/>
<rect x="11" y="29" width="1" height="1" fill="#061106"/>
<rect x="12" y="29" width="1" height="1" fill="#2c5731"/>
<rect x="13" y="29" width="1" height="1" fill="#000301"/>
<rect x="14" y="29" width="1" height="1" fill="#4e8b2f"/>
<rect x="15" y="29" width="1" height="1" fill="#4d8c2c"/>
<rect x="16" y="29" width="2" height="1" fill="#84af44"/>
<rect x="18" y="29" width="1" height="1" fill="#83af42"/>
<rect x="19" y="29" width="1" height="1" fill="#000000"/>
<rect x="20" y="29" width="1" height="1" fill="#845a2c"/>
<rect x="21" y="29" width="1" height="1" fill="#84582e"/>
<rect x="22" y="29" width="3" height="1" fill="#85582e"/>
<rect x="25" y="29" width="1" height="1" fill="#000100"/>
<rect x="26" y="29" width="1" height="1" fill="#275929"/>
<rect x="27" y="29" width="1" height="1" fill="#010300"/>
<rect x="8" y="30" width="1" height="1" fill="#636768"/>
<rect x="9" y="30" width="1" height="1" fill="#020204"/>
<rect x="10" y="30" width="1" height="1" fill="#1d2e19"/>
<rect x="11" y="30" width="1" height="1" fill="#4e8836"/>
<rect x="12" y="30" width="1" height="1" fill="#2f5631"/>
<rect x="13" y="30" width="1" height="1" fill="#010301"/>
<rect x="14" y="30" width="1" height="1" fill="#518a32"/>
<rect x="15" y="30" width="1" height="1" fill="#4c8d2c"/>
<rect x="16" y="30" width="1" height="1" fill="#4c8d2e"/>
<rect x="17" y="30" width="1" height="1" fill="#83ae47"/>
<rect x="18" y="30" width="1" height="1" fill="#83ae44"/>
<rect x="19" y="30" width="1" height="1" fill="#000103"/>
<rect x="20" y="30" width="1" height="1" fill="#bb9350"/>
<rect x="21" y="30" width="1" height="1" fill="#bb9250"/>
<rect x="22" y="30" width="1" height="1" fill="#bb9251"/>
<rect x="23" y="30" width="1" height="1" fill="#be9351"/>
<rect x="24" y="30" width="1" height="1" fill="#020102"/>
<rect x="25" y="30" width="1" height="1" fill="#245c25"/>
<rect x="26" y="30" width="1" height="1" fill="#255a2b"/>
<rect x="27" y="30" width="1" height="1" fill="#000201"/>
<rect x="7" y="31" width="1" height="1" fill="#3e3e40"/>
<rect x="8" y="31" width="1" height="1" fill="#554127"/>
<rect x="9" y="31" width="1" height="1" fill="#4f3629"/>
<rect x="10" y="31" width="1" height="1" fill="#1c2e19"/>
<rect x="11" y="31" width="1" height="1" fill="#4c8733"/>
<rect x="12" y="31" width="1" height="1" fill="#26592a"/>
<rect x="13" y="31" width="1" height="1" fill="#29572e"/>
<rect x="14" y="31" width="1" height="1" fill="#010602"/>
<rect x="15" y="31" width="2" height="1" fill="#4d8d2d"/>
<rect x="17" y="31" width="1" height="1" fill="#82af46"/>
<rect x="18" y="31" width="1" height="1" fill="#84ae43"/>
<rect x="19" y="31" width="1" height="1" fill="#000000"/>
<rect x="20" y="31" width="1" height="1" fill="#855a2d"/>
<rect x="21" y="31" width="1" height="1" fill="#86592f"/>
<rect x="22" y="31" width="1" height="1" fill="#855a2d"/>
<rect x="23" y="31" width="1" height="1" fill="#010100"/>
<rect x="24" y="31" width="1" height="1" fill="#28582a"/>
<rect x="25" y="31" width="2" height="1" fill="#255a2a"/>
<rect x="27" y="31" width="1" height="1" fill="#000301"/>
<rect x="7" y="32" width="1" height="1" fill="#3e4041"/>
<rect x="8" y="32" width="1" height="1" fill="#020305"/>
<rect x="9" y="32" width="1" height="1" fill="#324b23"/>
<rect x="10" y="32" width="1" height="1" fill="#488036"/>
<rect x="11" y="32" width="1" height="1" fill="#245a2b"/>
<rect x="12" y="32" width="1" height="1" fill="#2f5634"/>
<rect x="13" y="32" width="1" height="1" fill="#000301"/>
<rect x="14" y="32" width="1" height="1" fill="#28592b"/>
<rect x="15" y="32" width="1" height="1" fill="#4d8c2d"/>
<rect x="16" y="32" width="1" height="1" fill="#4c8d2d"/>
<rect x="17" y="32" width="1" height="1" fill="#82ae45"/>
<rect x="18" y="32" width="1" height="1" fill="#4c8c2c"/>
<rect x="19" y="32" width="1" height="1" fill="#020101"/>
<rect x="20" y="32" width="1" height="1" fill="#825a27"/>
<rect x="21" y="32" width="1" height="1" fill="#010103"/>
<rect x="22" y="32" width="1" height="1" fill="#010102"/>
<rect x="23" y="32" width="1" height="1" fill="#245928"/>
<rect x="24" y="32" width="1" height="1" fill="#26592a"/>
<rect x="25" y="32" width="1" height="1" fill="#275829"/>
<rect x="26" y="32" width="1" height="1" fill="#040201"/>
<rect x="6" y="33" width="1" height="1" fill="#0c0c0c"/>
<rect x="7" y="33" width="1" height="1" fill="#70553c"/>
<rect x="8" y="33" width="1" height="1" fill="#34261a"/>
<rect x="9" y="33" width="1" height="1" fill="#314d23"/>
<rect x="10" y="33" width="1" height="1" fill="#468033"/>
<rect x="11" y="33" width="1" height="1" fill="#2a522e"/>
<rect x="12" y="33" width="1" height="1" fill="#000901"/>
<rect x="13" y="33" width="1" height="1" fill="#29592c"/>
<rect x="14" y="33" width="1" height="1" fill="#245a2a"/>
<rect x="15" y="33" width="1" height="1" fill="#265a25"/>
<rect x="16" y="33" width="1" height="1" fill="#4d8d2e"/>
<rect x="17" y="33" width="1" height="1" fill="#4f8c2b"/>
<rect x="18" y="33" width="1" height="1" fill="#020502"/>
<rect x="19" y="33" width="1" height="1" fill="#010001"/>
<rect x="20" y="33" width="1" height="1" fill="#050103"/>
<rect x="21" y="33" width="1" height="1" fill="#285828"/>
<rect x="22" y="33" width="1" height="1" fill="#2a592c"/>
<rect x="23" y="33" width="1" height="1" fill="#255829"/>
<rect x="24" y="33" width="1" height="1" fill="#245a2b"/>
<rect x="25" y="33" width="1" height="1" fill="#030102"/>
<rect x="4" y="34" width="1" height="1" fill="#0a090a"/>
<rect x="5" y="34" width="1" height="1" fill="#7a5b3d"/>
<rect x="6" y="34" width="1" height="1" fill="#0a0200"/>
<rect x="7" y="34" width="1" height="1" fill="#040100"/>
<rect x="8" y="34" width="1" height="1" fill="#415a2f"/>
<rect x="9" y="34" width="1" height="1" fill="#397430"/>
<rect x="10" y="34" width="1" height="1" fill="#455928"/>
<rect x="11" y="34" width="1" height="1" fill="#6f5c3a"/>
<rect x="12" y="34" width="1" height="1" fill="#000701"/>
<rect x="13" y="34" width="1" height="1" fill="#265a2a"/>
<rect x="14" y="34" width="1" height="1" fill="#29592b"/>
<rect x="15" y="34" width="1" height="1" fill="#000302"/>
<rect x="16" y="34" width="2" height="1" fill="#000400"/>
<rect x="19" y="34" width="1" height="1" fill="#030002"/>
<rect x="20" y="34" width="1" height="1" fill="#2a572c"/>
<rect x="21" y="34" width="1" height="1" fill="#265a29"/>
<rect x="22" y="34" width="1" height="1" fill="#265a2a"/>
<rect x="23" y="34" width="1" height="1" fill="#4e8c30"/>
<rect x="24" y="34" width="1" height="1" fill="#000500"/>
<rect x="2" y="35" width="1" height="1" fill="#0b0b0b"/>
<rect x="3" y="35" width="1" height="1" fill="#715530"/>
<rect x="4" y="35" width="1" height="1" fill="#070302"/>
<rect x="5" y="35" width="1" height="1" fill="#0b0300"/>
<rect x="6" y="35" width="1" height="1" fill="#587f43"/>
<rect x="7" y="35" width="1" height="1" fill="#558939"/>
<rect x="8" y="35" width="1" height="1" fill="#376b27"/>
<rect x="9" y="35" width="1" height="1" fill="#495b27"/>
<rect x="10" y="35" width="1" height="1" fill="#7e5c30"/>
<rect x="11" y="35" width="1" height="1" fill="#775935"/>
<rect x="12" y="35" width="1" height="1" fill="#000700"/>
<rect x="13" y="35" width="1" height="1" fill="#2a572a"/>
<rect x="14" y="35" width="1" height="1" fill="#255a27"/>
<rect x="15" y="35" width="1" height="1" fill="#2e5630"/>
<rect x="16" y="35" width="1" height="1" fill="#020202"/>
<rect x="19" y="35" width="1" height="1" fill="#010002"/>
<rect x="20" y="35" width="1" height="1" fill="#275928"/>
<rect x="21" y="35" width="1" height="1" fill="#255a29"/>
<rect x="22" y="35" width="1" height="1" fill="#4f8a37"/>
<rect x="23" y="35" width="1" height="1" fill="#020c05"/>
<rect x="1" y="36" width="1" height="1" fill="#1d1e1c"/>
<rect x="2" y="36" width="1" height="1" fill="#010102"/>
<rect x="3" y="36" width="1" height="1" fill="#150d09"/>
<rect x="4" y="36" width="1" height="1" fill="#030003"/>
<rect x="5" y="36" width="1" height="1" fill="#587c45"/>
<rect x="6" y="36" width="1" height="1" fill="#2a6121"/>
<rect x="7" y="36" width="1" height="1" fill="#275d24"/>
<rect x="8" y="36" width="1" height="1" fill="#57602e"/>
<rect x="9" y="36" width="1" height="1" fill="#4c3b27"/>
<rect x="10" y="36" width="1" height="1" fill="#140d07"/>
<rect x="11" y="36" width="1" height="1" fill="#342b25"/>
<rect x="13" y="36" width="1" height="1" fill="#061106"/>
<rect x="14" y="36" width="1" height="1" fill="#285929"/>
<rect x="15" y="36" width="1" height="1" fill="#4e883f"/>
<rect x="16" y="36" width="1" height="1" fill="#000100"/>
<rect x="20" y="36" width="1" height="1" fill="#060e09"/>
<rect x="21" y="36" width="1" height="1" fill="#265929"/>
<rect x="22" y="36" width="1" height="1" fill="#4e8c2f"/>
<rect x="23" y="36" width="1" height="1" fill="#030002"/>
<rect x="0" y="37" width="1" height="1" fill="#4e4e4f"/>
<rect x="1" y="37" width="1" height="1" fill="#4b7139"/>
<rect x="2" y="37" width="1" height="1" fill="#487336"/>
<rect x="3" y="37" width="1" height="1" fill="#487435"/>
<rect x="4" y="37" width="1" height="1" fill="#29482b"/>
<rect x="5" y="37" width="1" height="1" fill="#2c6124"/>
<rect x="6" y="37" width="1" height="1" fill="#596130"/>
<rect x="7" y="37" width="1" height="1" fill="#695d32"/>
<rect x="8" y="37" width="1" height="1" fill="#413421"/>
<rect x="9" y="37" width="1" height="1" fill="#867d7a"/>
<rect x="10" y="37" width="1" height="1" fill="#d8d8d8"/>
<rect x="11" y="37" width="1" height="1" fill="#d9d9d9"/>
<rect x="13" y="37" width="1" height="1" fill="#010300"/>
<rect x="14" y="37" width="1" height="1" fill="#265a27"/>
<rect x="15" y="37" width="1" height="1" fill="#4b8e2c"/>
<rect x="16" y="37" width="1" height="1" fill="#4a6f37"/>
<rect x="17" y="37" width="1" height="1" fill="#4d4d4d"/>
<rect x="20" y="37" width="1" height="1" fill="#010103"/>
<rect x="21" y="37" width="1" height="1" fill="#275b2c"/>
<rect x="22" y="37" width="1" height="1" fill="#2e6625"/>
<rect x="23" y="37" width="1" height="1" fill="#4a7334"/>
<rect x="24" y="37" width="1" height="1" fill="#4e4e4e"/>
<rect x="0" y="38" width="1" height="1" fill="#999a9a"/>
<rect x="1" y="38" width="1" height="1" fill="#2e4f23"/>
<rect x="2" y="38" width="1" height="1" fill="#2d4b1e"/>
<rect x="3" y="38" width="1" height="1" fill="#2d4920"/>
<rect x="4" y="38" width="1" height="1" fill="#192e1a"/>
<rect x="5" y="38" width="1" height="1" fill="#192d1b"/>
<rect x="6" y="38" width="1" height="1" fill="#3b3322"/>
<rect x="7" y="38" width="1" height="1" fill="#442f22"/>
<rect x="8" y="38" width="1" height="1" fill="#7f756c"/>
<rect x="9" y="38" width="1" height="1" fill="#cccbcc"/>
<rect x="13" y="38" width="1" height="1" fill="#010301"/>
<rect x="14" y="38" width="1" height="1" fill="#265a2b"/>
<rect x="15" y="38" width="1" height="1" fill="#2d4a21"/>
<rect x="16" y="38" width="1" height="1" fill="#4f8c2d"/>
<rect x="17" y="38" width="1" height="1" fill="#020002"/>
<rect x="20" y="38" width="1" height="1" fill="#010003"/>
<rect x="21" y="38" width="1" height="1" fill="#245a2b"/>
<rect x="22" y="38" width="1" height="1" fill="#1a2e19"/>
<rect x="23" y="38" width="1" height="1" fill="#377129"/>
<rect x="24" y="38" width="1" height="1" fill="#000001"/>
<rect x="1" y="39" width="1" height="1" fill="#727272"/>
<rect x="2" y="39" width="6" height="1" fill="#717171"/>
<rect x="8" y="39" width="1" height="1" fill="#c8c8c8"/>
<rect x="13" y="39" width="1" height="1" fill="#010103"/>
<rect x="14" y="39" width="1" height="1" fill="#203a21"/>
<rect x="15" y="39" width="1" height="1" fill="#574535"/>
<rect x="16" y="39" width="1" height="1" fill="#385b25"/>
<rect x="17" y="39" width="1" height="1" fill="#564531"/>
<rect x="18" y="39" width="1" height="1" fill="#a09f9c"/>
<rect x="20" y="39" width="1" height="1" fill="#010003"/>
<rect x="21" y="39" width="1" height="1" fill="#1d371d"/>
<rect x="22" y="39" width="1" height="1" fill="#584534"/>
<rect x="23" y="39" width="1" height="1" fill="#1b381e"/>
<rect x="24" y="39" width="1" height="1" fill="#564631"/>
<rect x="25" y="39" width="1" height="1" fill="#9fa0a1"/>
<rect x="13" y="40" width="1" height="1" fill="#49494a"/>
<rect x="14" y="40" width="1" height="1" fill="#070506"/>
<rect x="15" y="40" width="1" height="1" fill="#a0835f"/>
<rect x="16" y="40" width="1" height="1" fill="#010003"/>
<rect x="17" y="40" width="1" height="1" fill="#9c8556"/>
<rect x="18" y="40" width="1" height="1" fill="#000000"/>
<rect x="20" y="40" width="1" height="1" fill="#48484a"/>
<rect x="21" y="40" width="1" height="1" fill="#010101"/>
<rect x="22" y="40" width="1" height="1" fill="#9f845d"/>
<rect x="23" y="40" width="1" height="1" fill="#000100"/>
<rect x="24" y="40" width="1" height="1" fill="#9d855d"/>
<rect x="25" y="40" width="1" height="1" fill="#030001"/>
<rect x="14" y="41" width="1" height="1" fill="#111111"/>
<rect x="15" y="41" width="1" height="1" fill="#101113"/>
<rect x="16" y="41" width="1" height="1" fill="#101010"/>
<rect x="17" y="41" width="1" height="1" fill="#0f1011"/>
<rect x="18" y="41" width="1" height="1" fill="#121011"/>
<rect x="21" y="41" width="1" height="1" fill="#111211"/>
<rect x="22" y="41" width="1" height="1" fill="#111113"/>
<rect x="23" y="41" width="1" height="1" fill="#111111"/>
<rect x="24" y="41" width="1" height="1" fill="#101112"/>
<rect x="25" y="41" width="1" height="1" fill="#101110"/>
</svg>
    `
  },
  {
    id: "jade-wyrm",
    name: "Jade Wyrm",
    svg: `
      <svg viewBox="0 0 48 42" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
<rect x="30" y="0" width="1" height="1" fill="#1f1309"/>
<rect x="21" y="1" width="1" height="1" fill="#f6f2c4"/>
<rect x="30" y="1" width="1" height="1" fill="#f1d989"/>
<rect x="31" y="1" width="1" height="1" fill="#7a7660"/>
<rect x="17" y="2" width="1" height="1" fill="#0c0707"/>
<rect x="18" y="2" width="1" height="1" fill="#130b09"/>
<rect x="19" y="2" width="1" height="1" fill="#aa2443"/>
<rect x="20" y="2" width="1" height="1" fill="#a72642"/>
<rect x="21" y="2" width="1" height="1" fill="#1a0b02"/>
<rect x="22" y="2" width="1" height="1" fill="#0d0305"/>
<rect x="23" y="2" width="1" height="1" fill="#a62642"/>
<rect x="24" y="2" width="1" height="1" fill="#a62742"/>
<rect x="25" y="2" width="1" height="1" fill="#a62740"/>
<rect x="26" y="2" width="1" height="1" fill="#0b0909"/>
<rect x="30" y="2" width="1" height="1" fill="#040404"/>
<rect x="31" y="2" width="1" height="1" fill="#f3efb1"/>
<rect x="32" y="2" width="1" height="1" fill="#111011"/>
<rect x="14" y="3" width="1" height="1" fill="#717374"/>
<rect x="15" y="3" width="1" height="1" fill="#522c30"/>
<rect x="16" y="3" width="1" height="1" fill="#5c1a24"/>
<rect x="17" y="3" width="1" height="1" fill="#be1e41"/>
<rect x="18" y="3" width="1" height="1" fill="#c01c3d"/>
<rect x="19" y="3" width="1" height="1" fill="#ba2040"/>
<rect x="20" y="3" width="1" height="1" fill="#b92442"/>
<rect x="21" y="3" width="1" height="1" fill="#541a21"/>
<rect x="22" y="3" width="1" height="1" fill="#f5e69c"/>
<rect x="23" y="3" width="1" height="1" fill="#653b3e"/>
<rect x="24" y="3" width="1" height="1" fill="#c02243"/>
<rect x="25" y="3" width="1" height="1" fill="#070701"/>
<rect x="26" y="3" width="1" height="1" fill="#5e1c2b"/>
<rect x="27" y="3" width="1" height="1" fill="#8a192c"/>
<rect x="28" y="3" width="1" height="1" fill="#552531"/>
<rect x="29" y="3" width="1" height="1" fill="#707373"/>
<rect x="30" y="3" width="1" height="1" fill="#050506"/>
<rect x="31" y="3" width="1" height="1" fill="#fbe68e"/>
<rect x="32" y="3" width="1" height="1" fill="#7a7b68"/>
<rect x="14" y="4" width="1" height="1" fill="#b22442"/>
<rect x="15" y="4" width="1" height="1" fill="#be2133"/>
<rect x="16" y="4" width="1" height="1" fill="#bb2434"/>
<rect x="17" y="4" width="1" height="1" fill="#ec5f45"/>
<rect x="18" y="4" width="2" height="1" fill="#ed604a"/>
<rect x="20" y="4" width="1" height="1" fill="#e4534e"/>
<rect x="21" y="4" width="1" height="1" fill="#b72641"/>
<rect x="22" y="4" width="1" height="1" fill="#f4d796"/>
<rect x="23" y="4" width="1" height="1" fill="#fbef94"/>
<rect x="24" y="4" width="1" height="1" fill="#391111"/>
<rect x="25" y="4" width="1" height="1" fill="#200101"/>
<rect x="26" y="4" width="1" height="1" fill="#f7f5ab"/>
<rect x="27" y="4" width="1" height="1" fill="#6f1c2f"/>
<rect x="28" y="4" width="1" height="1" fill="#be1f3e"/>
<rect x="29" y="4" width="1" height="1" fill="#bb2041"/>
<rect x="30" y="4" width="1" height="1" fill="#0f0101"/>
<rect x="31" y="4" width="1" height="1" fill="#fada6f"/>
<rect x="32" y="4" width="1" height="1" fill="#ebe4b1"/>
<rect x="13" y="5" width="1" height="1" fill="#b3213e"/>
<rect x="14" y="5" width="1" height="1" fill="#bf2239"/>
<rect x="15" y="5" width="5" height="1" fill="#eb624a"/>
<rect x="20" y="5" width="1" height="1" fill="#ec634b"/>
<rect x="21" y="5" width="1" height="1" fill="#eb6157"/>
<rect x="22" y="5" width="1" height="1" fill="#1b0108"/>
<rect x="23" y="5" width="1" height="1" fill="#f6dc71"/>
<rect x="24" y="5" width="1" height="1" fill="#ceca9d"/>
<rect x="25" y="5" width="1" height="1" fill="#ad2b43"/>
<rect x="26" y="5" width="1" height="1" fill="#f8f8b4"/>
<rect x="27" y="5" width="1" height="1" fill="#6f614d"/>
<rect x="28" y="5" width="1" height="1" fill="#b9213f"/>
<rect x="29" y="5" width="1" height="1" fill="#b82142"/>
<rect x="30" y="5" width="1" height="1" fill="#af233c"/>
<rect x="31" y="5" width="1" height="1" fill="#8b7c4b"/>
<rect x="32" y="5" width="1" height="1" fill="#f1de82"/>
<rect x="33" y="5" width="1" height="1" fill="#080704"/>
<rect x="11" y="6" width="1" height="1" fill="#2b292c"/>
<rect x="12" y="6" width="1" height="1" fill="#a9213b"/>
<rect x="13" y="6" width="1" height="1" fill="#bc203a"/>
<rect x="14" y="6" width="1" height="1" fill="#ec6148"/>
<rect x="15" y="6" width="5" height="1" fill="#eb624a"/>
<rect x="20" y="6" width="1" height="1" fill="#ec6349"/>
<rect x="21" y="6" width="1" height="1" fill="#eb614a"/>
<rect x="22" y="6" width="1" height="1" fill="#bf1e33"/>
<rect x="23" y="6" width="1" height="1" fill="#ab9a5e"/>
<rect x="24" y="6" width="1" height="1" fill="#fadc70"/>
<rect x="25" y="6" width="1" height="1" fill="#dcdaae"/>
<rect x="26" y="6" width="1" height="1" fill="#fdf6b8"/>
<rect x="27" y="6" width="1" height="1" fill="#e8e6aa"/>
<rect x="28" y="6" width="1" height="1" fill="#2e070d"/>
<rect x="29" y="6" width="1" height="1" fill="#962639"/>
<rect x="30" y="6" width="1" height="1" fill="#99263d"/>
<rect x="31" y="6" width="1" height="1" fill="#87784e"/>
<rect x="32" y="6" width="1" height="1" fill="#f9da76"/>
<rect x="33" y="6" width="1" height="1" fill="#fbf7a9"/>
<rect x="34" y="6" width="1" height="1" fill="#272823"/>
<rect x="11" y="7" width="1" height="1" fill="#a02843"/>
<rect x="12" y="7" width="1" height="1" fill="#c42e44"/>
<rect x="13" y="7" width="1" height="1" fill="#eb6147"/>
<rect x="14" y="7" width="2" height="1" fill="#eb624a"/>
<rect x="16" y="7" width="2" height="1" fill="#ec634b"/>
<rect x="18" y="7" width="1" height="1" fill="#e8634a"/>
<rect x="19" y="7" width="1" height="1" fill="#ee614d"/>
<rect x="20" y="7" width="1" height="1" fill="#e8704b"/>
<rect x="21" y="7" width="1" height="1" fill="#ea8f55"/>
<rect x="22" y="7" width="1" height="1" fill="#ca6a4d"/>
<rect x="23" y="7" width="1" height="1" fill="#4b1718"/>
<rect x="24" y="7" width="1" height="1" fill="#fbd677"/>
<rect x="25" y="7" width="1" height="1" fill="#fcd774"/>
<rect x="26" y="7" width="1" height="1" fill="#9a8755"/>
<rect x="27" y="7" width="1" height="1" fill="#fcf5ab"/>
<rect x="28" y="7" width="1" height="1" fill="#d8d6aa"/>
<rect x="29" y="7" width="1" height="1" fill="#b6233e"/>
<rect x="30" y="7" width="1" height="1" fill="#ea6149"/>
<rect x="31" y="7" width="1" height="1" fill="#a24a39"/>
<rect x="32" y="7" width="1" height="1" fill="#511d11"/>
<rect x="33" y="7" width="1" height="1" fill="#d69f81"/>
<rect x="34" y="7" width="1" height="1" fill="#76653c"/>
<rect x="10" y="8" width="1" height="1" fill="#080600"/>
<rect x="11" y="8" width="1" height="1" fill="#b7223d"/>
<rect x="12" y="8" width="1" height="1" fill="#ec634c"/>
<rect x="13" y="8" width="1" height="1" fill="#eb614b"/>
<rect x="14" y="8" width="2" height="1" fill="#eb624a"/>
<rect x="16" y="8" width="1" height="1" fill="#ec634b"/>
<rect x="17" y="8" width="1" height="1" fill="#ea6249"/>
<rect x="18" y="8" width="1" height="1" fill="#e26742"/>
<rect x="19" y="8" width="1" height="1" fill="#f4b36f"/>
<rect x="20" y="8" width="1" height="1" fill="#fcda79"/>
<rect x="21" y="8" width="1" height="1" fill="#f7da74"/>
<rect x="22" y="8" width="1" height="1" fill="#fadb69"/>
<rect x="23" y="8" width="1" height="1" fill="#f2b166"/>
<rect x="24" y="8" width="1" height="1" fill="#392e18"/>
<rect x="25" y="8" width="1" height="1" fill="#f3e087"/>
<rect x="26" y="8" width="1" height="1" fill="#f7dc6a"/>
<rect x="28" y="8" width="1" height="1" fill="#faf6ae"/>
<rect x="29" y="8" width="1" height="1" fill="#aa2b44"/>
<rect x="30" y="8" width="1" height="1" fill="#eb614a"/>
<rect x="31" y="8" width="2" height="1" fill="#eb624a"/>
<rect x="33" y="8" width="1" height="1" fill="#b92233"/>
<rect x="34" y="8" width="1" height="1" fill="#f4ca77"/>
<rect x="35" y="8" width="1" height="1" fill="#5f656b"/>
<rect x="40" y="8" width="1" height="1" fill="#f0e184"/>
<rect x="10" y="9" width="1" height="1" fill="#ad2745"/>
<rect x="11" y="9" width="1" height="1" fill="#ec5a57"/>
<rect x="12" y="9" width="5" height="1" fill="#eb624a"/>
<rect x="17" y="9" width="1" height="1" fill="#cf6e4a"/>
<rect x="18" y="9" width="1" height="1" fill="#fef4a6"/>
<rect x="19" y="9" width="1" height="1" fill="#fbf5ad"/>
<rect x="20" y="9" width="1" height="1" fill="#ec5f4b"/>
<rect x="21" y="9" width="1" height="1" fill="#f9f6ab"/>
<rect x="22" y="9" width="1" height="1" fill="#faf3a7"/>
<rect x="23" y="9" width="1" height="1" fill="#e3895e"/>
<rect x="24" y="9" width="1" height="1" fill="#c9b473"/>
<rect x="25" y="9" width="1" height="1" fill="#030601"/>
<rect x="26" y="9" width="1" height="1" fill="#050604"/>
<rect x="27" y="9" width="1" height="1" fill="#6d573c"/>
<rect x="28" y="9" width="1" height="1" fill="#b02a36"/>
<rect x="29" y="9" width="1" height="1" fill="#f9f1c1"/>
<rect x="30" y="9" width="1" height="1" fill="#a6283f"/>
<rect x="31" y="9" width="1" height="1" fill="#eb624a"/>
<rect x="32" y="9" width="1" height="1" fill="#ec634b"/>
<rect x="33" y="9" width="1" height="1" fill="#eb614d"/>
<rect x="34" y="9" width="1" height="1" fill="#b92636"/>
<rect x="35" y="9" width="1" height="1" fill="#661c2a"/>
<rect x="40" y="9" width="1" height="1" fill="#100500"/>
<rect x="41" y="9" width="1" height="1" fill="#0c0204"/>
<rect x="9" y="10" width="1" height="1" fill="#47272f"/>
<rect x="10" y="10" width="1" height="1" fill="#e65555"/>
<rect x="11" y="10" width="1" height="1" fill="#ec6149"/>
<rect x="12" y="10" width="3" height="1" fill="#eb624a"/>
<rect x="15" y="10" width="1" height="1" fill="#e8624a"/>
<rect x="16" y="10" width="1" height="1" fill="#ed614a"/>
<rect x="17" y="10" width="1" height="1" fill="#d4855b"/>
<rect x="18" y="10" width="1" height="1" fill="#faf6ad"/>
<rect x="19" y="10" width="1" height="1" fill="#fef5ad"/>
<rect x="20" y="10" width="1" height="1" fill="#cac395"/>
<rect x="21" y="10" width="1" height="1" fill="#401512"/>
<rect x="23" y="10" width="1" height="1" fill="#5b4442"/>
<rect x="24" y="10" width="1" height="1" fill="#352d1c"/>
<rect x="25" y="10" width="1" height="1" fill="#050206"/>
<rect x="26" y="10" width="1" height="1" fill="#cfb866"/>
<rect x="27" y="10" width="1" height="1" fill="#6f503c"/>
<rect x="28" y="10" width="1" height="1" fill="#c41c45"/>
<rect x="29" y="10" width="1" height="1" fill="#e35453"/>
<rect x="30" y="10" width="1" height="1" fill="#e3534e"/>
<rect x="31" y="10" width="1" height="1" fill="#311610"/>
<rect x="32" y="10" width="1" height="1" fill="#331514"/>
<rect x="33" y="10" width="1" height="1" fill="#3e1513"/>
<rect x="34" y="10" width="1" height="1" fill="#ed6049"/>
<rect x="35" y="10" width="1" height="1" fill="#da4944"/>
<rect x="36" y="10" width="1" height="1" fill="#782c3d"/>
<rect x="41" y="10" width="1" height="1" fill="#f3db7f"/>
<rect x="9" y="11" width="1" height="1" fill="#1f0006"/>
<rect x="10" y="11" width="1" height="1" fill="#e9624c"/>
<rect x="11" y="11" width="1" height="1" fill="#ed614b"/>
<rect x="12" y="11" width="1" height="1" fill="#eb624a"/>
<rect x="13" y="11" width="1" height="1" fill="#ec624a"/>
<rect x="14" y="11" width="1" height="1" fill="#ec6048"/>
<rect x="15" y="11" width="1" height="1" fill="#f18563"/>
<rect x="16" y="11" width="1" height="1" fill="#f7f9b1"/>
<rect x="17" y="11" width="1" height="1" fill="#f8f5b0"/>
<rect x="18" y="11" width="1" height="1" fill="#ed8c66"/>
<rect x="19" y="11" width="1" height="1" fill="#bdaf7e"/>
<rect x="20" y="11" width="1" height="1" fill="#636663"/>
<rect x="24" y="11" width="1" height="1" fill="#57584d"/>
<rect x="25" y="11" width="1" height="1" fill="#f9f5ae"/>
<rect x="26" y="11" width="1" height="1" fill="#f9dd6e"/>
<rect x="27" y="11" width="1" height="1" fill="#cbb566"/>
<rect x="28" y="11" width="1" height="1" fill="#1a0a0b"/>
<rect x="29" y="11" width="1" height="1" fill="#85162a"/>
<rect x="30" y="11" width="1" height="1" fill="#e14a46"/>
<rect x="31" y="11" width="1" height="1" fill="#805d57"/>
<rect x="32" y="11" width="1" height="1" fill="#fef4ae"/>
<rect x="33" y="11" width="1" height="1" fill="#fbf5b1"/>
<rect x="34" y="11" width="1" height="1" fill="#9c4c38"/>
<rect x="35" y="11" width="1" height="1" fill="#c0563e"/>
<rect x="36" y="11" width="1" height="1" fill="#d94e45"/>
<rect x="37" y="11" width="1" height="1" fill="#490f14"/>
<rect x="41" y="11" width="1" height="1" fill="#040607"/>
<rect x="42" y="11" width="1" height="1" fill="#78693e"/>
<rect x="8" y="12" width="1" height="1" fill="#721729"/>
<rect x="9" y="12" width="1" height="1" fill="#320100"/>
<rect x="10" y="12" width="2" height="1" fill="#ea6149"/>
<rect x="12" y="12" width="1" height="1" fill="#ec634b"/>
<rect x="13" y="12" width="1" height="1" fill="#eb624a"/>
<rect x="14" y="12" width="1" height="1" fill="#e6654b"/>
<rect x="15" y="12" width="1" height="1" fill="#f9f5af"/>
<rect x="16" y="12" width="1" height="1" fill="#fcf6b0"/>
<rect x="17" y="12" width="1" height="1" fill="#fef6ae"/>
<rect x="18" y="12" width="1" height="1" fill="#f8f3a9"/>
<rect x="25" y="12" width="1" height="1" fill="#faf4ae"/>
<rect x="26" y="12" width="1" height="1" fill="#f5db7d"/>
<rect x="27" y="12" width="1" height="1" fill="#691f2b"/>
<rect x="28" y="12" width="1" height="1" fill="#ab2a4b"/>
<rect x="29" y="12" width="1" height="1" fill="#b92236"/>
<rect x="30" y="12" width="1" height="1" fill="#faf6ad"/>
<rect x="31" y="12" width="1" height="1" fill="#fef5b5"/>
<rect x="32" y="12" width="1" height="1" fill="#faf6b5"/>
<rect x="33" y="12" width="1" height="1" fill="#f7f5b4"/>
<rect x="34" y="12" width="1" height="1" fill="#fbf0ae"/>
<rect x="35" y="12" width="1" height="1" fill="#878a6a"/>
<rect x="36" y="12" width="1" height="1" fill="#e96359"/>
<rect x="37" y="12" width="1" height="1" fill="#120602"/>
<rect x="41" y="12" width="1" height="1" fill="#08040a"/>
<rect x="42" y="12" width="1" height="1" fill="#fadc79"/>
<rect x="43" y="12" width="1" height="1" fill="#ad9d60"/>
<rect x="3" y="13" width="1" height="1" fill="#000300"/>
<rect x="4" y="13" width="1" height="1" fill="#060604"/>
<rect x="5" y="13" width="1" height="1" fill="#fbfbf7"/>
<rect x="6" y="13" width="1" height="1" fill="#0c0707"/>
<rect x="7" y="13" width="1" height="1" fill="#090808"/>
<rect x="8" y="13" width="1" height="1" fill="#be213f"/>
<rect x="9" y="13" width="1" height="1" fill="#bc2635"/>
<rect x="10" y="13" width="3" height="1" fill="#eb624a"/>
<rect x="13" y="13" width="1" height="1" fill="#ea614a"/>
<rect x="14" y="13" width="1" height="1" fill="#fdedae"/>
<rect x="15" y="13" width="1" height="1" fill="#cd8457"/>
<rect x="16" y="13" width="1" height="1" fill="#d76a49"/>
<rect x="17" y="13" width="1" height="1" fill="#faf3ab"/>
<rect x="18" y="13" width="1" height="1" fill="#080900"/>
<rect x="19" y="13" width="1" height="1" fill="#330d12"/>
<rect x="21" y="13" width="1" height="1" fill="#060707"/>
<rect x="22" y="13" width="1" height="1" fill="#f8f9f4"/>
<rect x="24" y="13" width="1" height="1" fill="#35352c"/>
<rect x="25" y="13" width="1" height="1" fill="#0c0700"/>
<rect x="26" y="13" width="1" height="1" fill="#fcf5aa"/>
<rect x="27" y="13" width="1" height="1" fill="#6e1c2d"/>
<rect x="28" y="13" width="1" height="1" fill="#05060a"/>
<rect x="29" y="13" width="1" height="1" fill="#180404"/>
<rect x="30" y="13" width="1" height="1" fill="#9e2a39"/>
<rect x="31" y="13" width="1" height="1" fill="#807a5f"/>
<rect x="32" y="13" width="1" height="1" fill="#050501"/>
<rect x="33" y="13" width="1" height="1" fill="#f5f5c2"/>
<rect x="34" y="13" width="1" height="1" fill="#151411"/>
<rect x="35" y="13" width="1" height="1" fill="#080605"/>
<rect x="36" y="13" width="1" height="1" fill="#070800"/>
<rect x="37" y="13" width="1" height="1" fill="#faf5b5"/>
<rect x="38" y="13" width="1" height="1" fill="#030403"/>
<rect x="42" y="13" width="1" height="1" fill="#c8b364"/>
<rect x="43" y="13" width="1" height="1" fill="#af9f5e"/>
<rect x="3" y="14" width="1" height="1" fill="#efe6bb"/>
<rect x="4" y="14" width="1" height="1" fill="#d1c49d"/>
<rect x="5" y="14" width="1" height="1" fill="#1d1b0b"/>
<rect x="6" y="14" width="1" height="1" fill="#f8d872"/>
<rect x="7" y="14" width="1" height="1" fill="#020101"/>
<rect x="8" y="14" width="1" height="1" fill="#be213f"/>
<rect x="9" y="14" width="1" height="1" fill="#ec6149"/>
<rect x="10" y="14" width="3" height="1" fill="#eb624a"/>
<rect x="13" y="14" width="1" height="1" fill="#de674a"/>
<rect x="14" y="14" width="1" height="1" fill="#fef1ae"/>
<rect x="15" y="14" width="1" height="1" fill="#fcf5ac"/>
<rect x="16" y="14" width="1" height="1" fill="#fcf6ad"/>
<rect x="17" y="14" width="1" height="1" fill="#f2cb92"/>
<rect x="18" y="14" width="1" height="1" fill="#040401"/>
<rect x="19" y="14" width="1" height="1" fill="#951e34"/>
<rect x="20" y="14" width="1" height="1" fill="#2f2c2f"/>
<rect x="21" y="14" width="1" height="1" fill="#bcb48f"/>
<rect x="22" y="14" width="1" height="1" fill="#b0a262"/>
<rect x="23" y="14" width="1" height="1" fill="#b19a55"/>
<rect x="24" y="14" width="1" height="1" fill="#0f1110"/>
<rect x="25" y="14" width="1" height="1" fill="#f6f3b2"/>
<rect x="26" y="14" width="1" height="1" fill="#f1e48b"/>
<rect x="27" y="14" width="1" height="1" fill="#714a38"/>
<rect x="28" y="14" width="1" height="1" fill="#9e283b"/>
<rect x="29" y="14" width="1" height="1" fill="#fbf0aa"/>
<rect x="30" y="14" width="1" height="1" fill="#090701"/>
<rect x="31" y="14" width="1" height="1" fill="#671620"/>
<rect x="32" y="14" width="1" height="1" fill="#141408"/>
<rect x="33" y="14" width="1" height="1" fill="#060302"/>
<rect x="34" y="14" width="1" height="1" fill="#eaeaab"/>
<rect x="35" y="14" width="1" height="1" fill="#89866d"/>
<rect x="36" y="14" width="1" height="1" fill="#090504"/>
<rect x="37" y="14" width="1" height="1" fill="#030303"/>
<rect x="38" y="14" width="1" height="1" fill="#272415"/>
<rect x="41" y="14" width="1" height="1" fill="#030205"/>
<rect x="42" y="14" width="1" height="1" fill="#fdd875"/>
<rect x="43" y="14" width="1" height="1" fill="#baa561"/>
<rect x="44" y="14" width="1" height="1" fill="#baa262"/>
<rect x="45" y="14" width="1" height="1" fill="#3e3a38"/>
<rect x="2" y="15" width="1" height="1" fill="#453623"/>
<rect x="3" y="15" width="1" height="1" fill="#090603"/>
<rect x="4" y="15" width="1" height="1" fill="#f8eb96"/>
<rect x="5" y="15" width="1" height="1" fill="#564627"/>
<rect x="6" y="15" width="1" height="1" fill="#f4d87f"/>
<rect x="7" y="15" width="1" height="1" fill="#ad2648"/>
<rect x="8" y="15" width="1" height="1" fill="#a42139"/>
<rect x="9" y="15" width="1" height="1" fill="#ed6248"/>
<rect x="10" y="15" width="2" height="1" fill="#ec634b"/>
<rect x="12" y="15" width="1" height="1" fill="#ed634b"/>
<rect x="13" y="15" width="1" height="1" fill="#dc6948"/>
<rect x="14" y="15" width="1" height="1" fill="#fdf1ac"/>
<rect x="15" y="15" width="1" height="1" fill="#fef3ad"/>
<rect x="16" y="15" width="1" height="1" fill="#fbf5ac"/>
<rect x="17" y="15" width="1" height="1" fill="#fdedb8"/>
<rect x="18" y="15" width="1" height="1" fill="#080401"/>
<rect x="19" y="15" width="1" height="1" fill="#c61d3f"/>
<rect x="20" y="15" width="1" height="1" fill="#8b1d35"/>
<rect x="21" y="15" width="1" height="1" fill="#f8f6b2"/>
<rect x="22" y="15" width="1" height="1" fill="#f2de7b"/>
<rect x="23" y="15" width="1" height="1" fill="#ae9b5e"/>
<rect x="24" y="15" width="1" height="1" fill="#c9c492"/>
<rect x="25" y="15" width="1" height="1" fill="#413e30"/>
<rect x="26" y="15" width="1" height="1" fill="#f8e189"/>
<rect x="27" y="15" width="1" height="1" fill="#8f7845"/>
<rect x="28" y="15" width="1" height="1" fill="#792434"/>
<rect x="29" y="15" width="1" height="1" fill="#fbf2b5"/>
<rect x="30" y="15" width="1" height="1" fill="#40402e"/>
<rect x="31" y="15" width="1" height="1" fill="#631a22"/>
<rect x="32" y="15" width="1" height="1" fill="#380f15"/>
<rect x="33" y="15" width="1" height="1" fill="#bbbd90"/>
<rect x="34" y="15" width="1" height="1" fill="#c0c093"/>
<rect x="35" y="15" width="1" height="1" fill="#872029"/>
<rect x="36" y="15" width="1" height="1" fill="#a82c3f"/>
<rect x="37" y="15" width="1" height="1" fill="#c4bc93"/>
<rect x="38" y="15" width="1" height="1" fill="#47443a"/>
<rect x="42" y="15" width="1" height="1" fill="#2e3230"/>
<rect x="43" y="15" width="1" height="1" fill="#2f3332"/>
<rect x="44" y="15" width="1" height="1" fill="#30342f"/>
<rect x="45" y="15" width="1" height="1" fill="#bbb16d"/>
<rect x="46" y="15" width="1" height="1" fill="#81613a"/>
<rect x="0" y="16" width="1" height="1" fill="#47484a"/>
<rect x="1" y="16" width="1" height="1" fill="#f9fcfb"/>
<rect x="2" y="16" width="1" height="1" fill="#f7da7d"/>
<rect x="3" y="16" width="1" height="1" fill="#f7dd78"/>
<rect x="4" y="16" width="1" height="1" fill="#979272"/>
<rect x="5" y="16" width="1" height="1" fill="#e1e2a7"/>
<rect x="6" y="16" width="1" height="1" fill="#f7d970"/>
<rect x="7" y="16" width="1" height="1" fill="#af2b31"/>
<rect x="8" y="16" width="1" height="1" fill="#5e1a22"/>
<rect x="9" y="16" width="1" height="1" fill="#e86242"/>
<rect x="10" y="16" width="2" height="1" fill="#eb624a"/>
<rect x="12" y="16" width="1" height="1" fill="#ec634b"/>
<rect x="13" y="16" width="1" height="1" fill="#ee614b"/>
<rect x="14" y="16" width="1" height="1" fill="#e06549"/>
<rect x="15" y="16" width="1" height="1" fill="#e46348"/>
<rect x="16" y="16" width="1" height="1" fill="#f9f5b2"/>
<rect x="17" y="16" width="1" height="1" fill="#feecb6"/>
<rect x="18" y="16" width="1" height="1" fill="#b6213d"/>
<rect x="19" y="16" width="1" height="1" fill="#8c1e35"/>
<rect x="20" y="16" width="1" height="1" fill="#802132"/>
<rect x="21" y="16" width="1" height="1" fill="#fcf3b2"/>
<rect x="22" y="16" width="1" height="1" fill="#f3e288"/>
<rect x="23" y="16" width="1" height="1" fill="#f9d878"/>
<rect x="24" y="16" width="1" height="1" fill="#060410"/>
<rect x="25" y="16" width="1" height="1" fill="#040400"/>
<rect x="26" y="16" width="2" height="1" fill="#fbf7ab"/>
<rect x="28" y="16" width="1" height="1" fill="#f4d6ad"/>
<rect x="29" y="16" width="1" height="1" fill="#120301"/>
<rect x="30" y="16" width="1" height="1" fill="#fbf1c6"/>
<rect x="31" y="16" width="1" height="1" fill="#6b1b24"/>
<rect x="32" y="16" width="1" height="1" fill="#bc1e3b"/>
<rect x="33" y="16" width="1" height="1" fill="#eb5f55"/>
<rect x="34" y="16" width="1" height="1" fill="#e7614e"/>
<rect x="35" y="16" width="1" height="1" fill="#883d36"/>
<rect x="36" y="16" width="1" height="1" fill="#220007"/>
<rect x="37" y="16" width="1" height="1" fill="#a82843"/>
<rect x="40" y="16" width="1" height="1" fill="#040402"/>
<rect x="41" y="16" width="1" height="1" fill="#0b0102"/>
<rect x="42" y="16" width="1" height="1" fill="#040301"/>
<rect x="43" y="16" width="1" height="1" fill="#0f0206"/>
<rect x="44" y="16" width="1" height="1" fill="#050308"/>
<rect x="45" y="16" width="1" height="1" fill="#080301"/>
<rect x="46" y="16" width="1" height="1" fill="#f8f8a8"/>
<rect x="47" y="16" width="1" height="1" fill="#c5bf92"/>
<rect x="3" y="17" width="1" height="1" fill="#080501"/>
<rect x="4" y="17" width="1" height="1" fill="#f5de7d"/>
<rect x="5" y="17" width="1" height="1" fill="#fcf7b4"/>
<rect x="6" y="17" width="1" height="1" fill="#fef39f"/>
<rect x="7" y="17" width="1" height="1" fill="#f8a273"/>
<rect x="8" y="17" width="1" height="1" fill="#601a23"/>
<rect x="9" y="17" width="1" height="1" fill="#ad282b"/>
<rect x="10" y="17" width="3" height="1" fill="#eb624a"/>
<rect x="13" y="17" width="1" height="1" fill="#d96947"/>
<rect x="14" y="17" width="1" height="1" fill="#faf6ad"/>
<rect x="15" y="17" width="1" height="1" fill="#fbf7ad"/>
<rect x="16" y="17" width="1" height="1" fill="#fcf4ae"/>
<rect x="17" y="17" width="1" height="1" fill="#fee5b0"/>
<rect x="18" y="17" width="1" height="1" fill="#b52241"/>
<rect x="19" y="17" width="1" height="1" fill="#0c0202"/>
<rect x="20" y="17" width="1" height="1" fill="#b42346"/>
<rect x="21" y="17" width="1" height="1" fill="#110300"/>
<rect x="22" y="17" width="1" height="1" fill="#f5f4b9"/>
<rect x="23" y="17" width="1" height="1" fill="#080502"/>
<rect x="24" y="17" width="1" height="1" fill="#f4e193"/>
<rect x="25" y="17" width="1" height="1" fill="#fcf5b2"/>
<rect x="26" y="17" width="1" height="1" fill="#040400"/>
<rect x="27" y="17" width="1" height="1" fill="#030300"/>
<rect x="28" y="17" width="1" height="1" fill="#060602"/>
<rect x="29" y="17" width="1" height="1" fill="#180201"/>
<rect x="30" y="17" width="1" height="1" fill="#1a0209"/>
<rect x="31" y="17" width="1" height="1" fill="#88876c"/>
<rect x="32" y="17" width="1" height="1" fill="#300101"/>
<rect x="33" y="17" width="1" height="1" fill="#e5624e"/>
<rect x="34" y="17" width="1" height="1" fill="#e76252"/>
<rect x="35" y="17" width="1" height="1" fill="#e06753"/>
<rect x="36" y="17" width="1" height="1" fill="#260101"/>
<rect x="37" y="17" width="1" height="1" fill="#a62843"/>
<rect x="38" y="17" width="1" height="1" fill="#c15d55"/>
<rect x="39" y="17" width="1" height="1" fill="#864742"/>
<rect x="40" y="17" width="1" height="1" fill="#e4685d"/>
<rect x="41" y="17" width="1" height="1" fill="#ea6146"/>
<rect x="42" y="17" width="1" height="1" fill="#dd6756"/>
<rect x="43" y="17" width="1" height="1" fill="#54482c"/>
<rect x="44" y="17" width="1" height="1" fill="#fcf4ae"/>
<rect x="45" y="17" width="1" height="1" fill="#fdf5b3"/>
<rect x="46" y="17" width="1" height="1" fill="#483e29"/>
<rect x="47" y="17" width="1" height="1" fill="#32312f"/>
<rect x="4" y="18" width="1" height="1" fill="#70695b"/>
<rect x="5" y="18" width="1" height="1" fill="#fad971"/>
<rect x="6" y="18" width="1" height="1" fill="#f5d87b"/>
<rect x="9" y="18" width="1" height="1" fill="#1c0100"/>
<rect x="10" y="18" width="1" height="1" fill="#ea624a"/>
<rect x="11" y="18" width="2" height="1" fill="#eb624a"/>
<rect x="13" y="18" width="1" height="1" fill="#db6948"/>
<rect x="14" y="18" width="1" height="1" fill="#fbf6ae"/>
<rect x="15" y="18" width="2" height="1" fill="#fef6ad"/>
<rect x="17" y="18" width="1" height="1" fill="#fbf7ad"/>
<rect x="18" y="18" width="1" height="1" fill="#b52037"/>
<rect x="19" y="18" width="1" height="1" fill="#370b11"/>
<rect x="20" y="18" width="1" height="1" fill="#7e7070"/>
<rect x="21" y="18" width="1" height="1" fill="#020605"/>
<rect x="22" y="18" width="1" height="1" fill="#faf6b9"/>
<rect x="23" y="18" width="1" height="1" fill="#c2be89"/>
<rect x="24" y="18" width="1" height="1" fill="#aaa280"/>
<rect x="26" y="18" width="1" height="1" fill="#faf6ac"/>
<rect x="27" y="18" width="1" height="1" fill="#595741"/>
<rect x="28" y="18" width="1" height="1" fill="#6d6b48"/>
<rect x="29" y="18" width="1" height="1" fill="#aba280"/>
<rect x="30" y="18" width="1" height="1" fill="#470f1b"/>
<rect x="31" y="18" width="1" height="1" fill="#3d111d"/>
<rect x="32" y="18" width="1" height="1" fill="#575044"/>
<rect x="33" y="18" width="1" height="1" fill="#a38f66"/>
<rect x="34" y="18" width="1" height="1" fill="#5b251f"/>
<rect x="35" y="18" width="1" height="1" fill="#e9634a"/>
<rect x="36" y="18" width="1" height="1" fill="#dc654e"/>
<rect x="37" y="18" width="1" height="1" fill="#a9a67d"/>
<rect x="38" y="18" width="1" height="1" fill="#bd4843"/>
<rect x="39" y="18" width="1" height="1" fill="#b45340"/>
<rect x="40" y="18" width="1" height="1" fill="#5a2723"/>
<rect x="41" y="18" width="1" height="1" fill="#5d2525"/>
<rect x="42" y="18" width="1" height="1" fill="#ee6044"/>
<rect x="43" y="18" width="1" height="1" fill="#622428"/>
<rect x="44" y="18" width="1" height="1" fill="#040806"/>
<rect x="45" y="18" width="1" height="1" fill="#a09262"/>
<rect x="5" y="19" width="1" height="1" fill="#363427"/>
<rect x="6" y="19" width="1" height="1" fill="#fbd971"/>
<rect x="7" y="19" width="1" height="1" fill="#150c00"/>
<rect x="9" y="19" width="1" height="1" fill="#1d0202"/>
<rect x="10" y="19" width="1" height="1" fill="#eb624b"/>
<rect x="11" y="19" width="2" height="1" fill="#eb624a"/>
<rect x="13" y="19" width="1" height="1" fill="#dc6848"/>
<rect x="14" y="19" width="1" height="1" fill="#fcf5ae"/>
<rect x="15" y="19" width="1" height="1" fill="#fbf6ac"/>
<rect x="16" y="19" width="1" height="1" fill="#fdeaa5"/>
<rect x="17" y="19" width="1" height="1" fill="#fcda9e"/>
<rect x="18" y="19" width="1" height="1" fill="#c3263c"/>
<rect x="19" y="19" width="1" height="1" fill="#b52140"/>
<rect x="20" y="19" width="1" height="1" fill="#523136"/>
<rect x="21" y="19" width="1" height="1" fill="#0f0505"/>
<rect x="22" y="19" width="1" height="1" fill="#090203"/>
<rect x="24" y="19" width="1" height="1" fill="#d2d1a7"/>
<rect x="25" y="19" width="1" height="1" fill="#252322"/>
<rect x="26" y="19" width="1" height="1" fill="#212328"/>
<rect x="29" y="19" width="1" height="1" fill="#cdcf9e"/>
<rect x="30" y="19" width="1" height="1" fill="#f6f6ad"/>
<rect x="31" y="19" width="1" height="1" fill="#2f2d1b"/>
<rect x="32" y="19" width="1" height="1" fill="#2d2f1c"/>
<rect x="33" y="19" width="1" height="1" fill="#2d311b"/>
<rect x="34" y="19" width="1" height="1" fill="#fcd873"/>
<rect x="35" y="19" width="1" height="1" fill="#231813"/>
<rect x="36" y="19" width="1" height="1" fill="#da5b54"/>
<rect x="37" y="19" width="1" height="1" fill="#070806"/>
<rect x="38" y="19" width="1" height="1" fill="#b1614c"/>
<rect x="39" y="19" width="1" height="1" fill="#8c1934"/>
<rect x="40" y="19" width="1" height="1" fill="#31060d"/>
<rect x="41" y="19" width="1" height="1" fill="#0b0100"/>
<rect x="42" y="19" width="1" height="1" fill="#4b3325"/>
<rect x="43" y="19" width="1" height="1" fill="#461819"/>
<rect x="44" y="19" width="1" height="1" fill="#f7d872"/>
<rect x="45" y="19" width="1" height="1" fill="#050706"/>
<rect x="6" y="20" width="1" height="1" fill="#050301"/>
<rect x="7" y="20" width="1" height="1" fill="#0c0606"/>
<rect x="10" y="20" width="1" height="1" fill="#e86054"/>
<rect x="11" y="20" width="1" height="1" fill="#ec6146"/>
<rect x="12" y="20" width="1" height="1" fill="#eb624a"/>
<rect x="13" y="20" width="1" height="1" fill="#e96349"/>
<rect x="14" y="20" width="1" height="1" fill="#dc6847"/>
<rect x="15" y="20" width="1" height="1" fill="#e9634a"/>
<rect x="16" y="20" width="1" height="1" fill="#df976c"/>
<rect x="17" y="20" width="1" height="1" fill="#fcf1ac"/>
<rect x="18" y="20" width="1" height="1" fill="#fbefb2"/>
<rect x="19" y="20" width="1" height="1" fill="#bc213e"/>
<rect x="20" y="20" width="1" height="1" fill="#c61c42"/>
<rect x="21" y="20" width="1" height="1" fill="#0d0205"/>
<rect x="30" y="20" width="1" height="1" fill="#f2f2c5"/>
<rect x="31" y="20" width="1" height="1" fill="#fcf6af"/>
<rect x="32" y="20" width="1" height="1" fill="#fdf7b0"/>
<rect x="33" y="20" width="1" height="1" fill="#faf6ac"/>
<rect x="34" y="20" width="1" height="1" fill="#f7f7ac"/>
<rect x="35" y="20" width="1" height="1" fill="#867b50"/>
<rect x="36" y="20" width="1" height="1" fill="#050403"/>
<rect x="37" y="20" width="1" height="1" fill="#f4f3bd"/>
<rect x="38" y="20" width="1" height="1" fill="#252a1d"/>
<rect x="39" y="20" width="1" height="1" fill="#f8e79a"/>
<rect x="40" y="20" width="1" height="1" fill="#a02c2d"/>
<rect x="41" y="20" width="1" height="1" fill="#f9f3aa"/>
<rect x="42" y="20" width="1" height="1" fill="#f9f5b0"/>
<rect x="43" y="20" width="1" height="1" fill="#f8d977"/>
<rect x="44" y="20" width="1" height="1" fill="#f4da80"/>
<rect x="45" y="20" width="1" height="1" fill="#f0dc81"/>
<rect x="10" y="21" width="1" height="1" fill="#1f0002"/>
<rect x="11" y="21" width="1" height="1" fill="#df5c4f"/>
<rect x="12" y="21" width="1" height="1" fill="#eb624a"/>
<rect x="13" y="21" width="1" height="1" fill="#e66349"/>
<rect x="14" y="21" width="1" height="1" fill="#f9f2ae"/>
<rect x="15" y="21" width="1" height="1" fill="#fdf7ad"/>
<rect x="16" y="21" width="2" height="1" fill="#fef6ad"/>
<rect x="18" y="21" width="1" height="1" fill="#fdf5ad"/>
<rect x="19" y="21" width="1" height="1" fill="#b7584a"/>
<rect x="20" y="21" width="1" height="1" fill="#b8233b"/>
<rect x="21" y="21" width="1" height="1" fill="#bb1d3d"/>
<rect x="22" y="21" width="1" height="1" fill="#e0655e"/>
<rect x="23" y="21" width="1" height="1" fill="#df6754"/>
<rect x="24" y="21" width="1" height="1" fill="#e16855"/>
<rect x="25" y="21" width="1" height="1" fill="#d36b69"/>
<rect x="26" y="21" width="1" height="1" fill="#02010a"/>
<rect x="33" y="21" width="1" height="1" fill="#9f2c43"/>
<rect x="34" y="21" width="1" height="1" fill="#aa2947"/>
<rect x="35" y="21" width="1" height="1" fill="#c4857b"/>
<rect x="36" y="21" width="1" height="1" fill="#f2f2cc"/>
<rect x="37" y="21" width="1" height="1" fill="#070402"/>
<rect x="38" y="21" width="1" height="1" fill="#efe096"/>
<rect x="39" y="21" width="1" height="1" fill="#080605"/>
<rect x="40" y="21" width="1" height="1" fill="#fbf7ac"/>
<rect x="41" y="21" width="1" height="1" fill="#0d0801"/>
<rect x="42" y="21" width="1" height="1" fill="#363225"/>
<rect x="43" y="21" width="1" height="1" fill="#59452b"/>
<rect x="44" y="21" width="1" height="1" fill="#070206"/>
<rect x="45" y="21" width="1" height="1" fill="#020316"/>
<rect x="46" y="21" width="1" height="1" fill="#0c070a"/>
<rect x="11" y="22" width="1" height="1" fill="#b43b49"/>
<rect x="12" y="22" width="1" height="1" fill="#ec634b"/>
<rect x="13" y="22" width="1" height="1" fill="#ea614a"/>
<rect x="14" y="22" width="1" height="1" fill="#ea6245"/>
<rect x="15" y="22" width="1" height="1" fill="#fdf7ad"/>
<rect x="16" y="22" width="2" height="1" fill="#fef6ad"/>
<rect x="18" y="22" width="1" height="1" fill="#fcf7a7"/>
<rect x="19" y="22" width="1" height="1" fill="#fbf8ac"/>
<rect x="20" y="22" width="1" height="1" fill="#d26a5a"/>
<rect x="21" y="22" width="1" height="1" fill="#b9203e"/>
<rect x="22" y="22" width="1" height="1" fill="#eb6154"/>
<rect x="23" y="22" width="1" height="1" fill="#eb6246"/>
<rect x="24" y="22" width="1" height="1" fill="#ed6448"/>
<rect x="25" y="22" width="1" height="1" fill="#ed614a"/>
<rect x="26" y="22" width="1" height="1" fill="#e8644b"/>
<rect x="27" y="22" width="1" height="1" fill="#ae4d3a"/>
<rect x="28" y="22" width="1" height="1" fill="#741a2a"/>
<rect x="29" y="22" width="1" height="1" fill="#61595a"/>
<rect x="30" y="22" width="1" height="1" fill="#5c5d5f"/>
<rect x="34" y="22" width="1" height="1" fill="#551220"/>
<rect x="35" y="22" width="1" height="1" fill="#3b131d"/>
<rect x="36" y="22" width="1" height="1" fill="#95926c"/>
<rect x="37" y="22" width="1" height="1" fill="#6e6a4e"/>
<rect x="38" y="22" width="1" height="1" fill="#e8da97"/>
<rect x="39" y="22" width="1" height="1" fill="#848167"/>
<rect x="40" y="22" width="1" height="1" fill="#716b58"/>
<rect x="41" y="22" width="1" height="1" fill="#f7e899"/>
<rect x="42" y="22" width="1" height="1" fill="#faec92"/>
<rect x="43" y="22" width="1" height="1" fill="#d5cd86"/>
<rect x="44" y="22" width="1" height="1" fill="#95916a"/>
<rect x="45" y="22" width="1" height="1" fill="#6c643b"/>
<rect x="46" y="22" width="1" height="1" fill="#b1ac82"/>
<rect x="47" y="22" width="1" height="1" fill="#e8e2c9"/>
<rect x="11" y="23" width="1" height="1" fill="#232326"/>
<rect x="12" y="23" width="1" height="1" fill="#bb3d4a"/>
<rect x="13" y="23" width="1" height="1" fill="#f26048"/>
<rect x="14" y="23" width="1" height="1" fill="#ed614a"/>
<rect x="15" y="23" width="1" height="1" fill="#fcd69d"/>
<rect x="16" y="23" width="1" height="1" fill="#fdf3af"/>
<rect x="17" y="23" width="1" height="1" fill="#fdf4ad"/>
<rect x="18" y="23" width="1" height="1" fill="#faf3ac"/>
<rect x="19" y="23" width="1" height="1" fill="#fae7a4"/>
<rect x="20" y="23" width="1" height="1" fill="#fce191"/>
<rect x="21" y="23" width="1" height="1" fill="#b23a32"/>
<rect x="22" y="23" width="1" height="1" fill="#bf2045"/>
<rect x="23" y="23" width="1" height="1" fill="#eb6249"/>
<rect x="24" y="23" width="1" height="1" fill="#ec634b"/>
<rect x="25" y="23" width="3" height="1" fill="#eb624a"/>
<rect x="28" y="23" width="1" height="1" fill="#e76548"/>
<rect x="29" y="23" width="1" height="1" fill="#ec6248"/>
<rect x="30" y="23" width="1" height="1" fill="#ed6447"/>
<rect x="31" y="23" width="1" height="1" fill="#2a0b06"/>
<rect x="35" y="23" width="1" height="1" fill="#141315"/>
<rect x="36" y="23" width="1" height="1" fill="#121319"/>
<rect x="37" y="23" width="1" height="1" fill="#070902"/>
<rect x="38" y="23" width="1" height="1" fill="#e8e5af"/>
<rect x="39" y="23" width="1" height="1" fill="#ebeaac"/>
<rect x="40" y="23" width="1" height="1" fill="#fcf3aa"/>
<rect x="41" y="23" width="1" height="1" fill="#e3e0b1"/>
<rect x="42" y="23" width="1" height="1" fill="#12151e"/>
<rect x="43" y="23" width="1" height="1" fill="#14141c"/>
<rect x="44" y="23" width="1" height="1" fill="#e1e0b1"/>
<rect x="45" y="23" width="1" height="1" fill="#ede185"/>
<rect x="46" y="23" width="1" height="1" fill="#0f1014"/>
<rect x="47" y="23" width="1" height="1" fill="#3e3b40"/>
<rect x="13" y="24" width="1" height="1" fill="#b4213a"/>
<rect x="14" y="24" width="1" height="1" fill="#e9624f"/>
<rect x="15" y="24" width="1" height="1" fill="#ef5f48"/>
<rect x="16" y="24" width="1" height="1" fill="#ed6449"/>
<rect x="17" y="24" width="1" height="1" fill="#e6664c"/>
<rect x="18" y="24" width="1" height="1" fill="#e4664b"/>
<rect x="19" y="24" width="1" height="1" fill="#f0cc95"/>
<rect x="20" y="24" width="1" height="1" fill="#fef6ae"/>
<rect x="21" y="24" width="1" height="1" fill="#fdf5a5"/>
<rect x="22" y="24" width="1" height="1" fill="#a82933"/>
<rect x="23" y="24" width="1" height="1" fill="#dc4d52"/>
<rect x="24" y="24" width="1" height="1" fill="#ef614d"/>
<rect x="25" y="24" width="4" height="1" fill="#eb624a"/>
<rect x="29" y="24" width="1" height="1" fill="#ed5f4a"/>
<rect x="30" y="24" width="1" height="1" fill="#eb6246"/>
<rect x="31" y="24" width="1" height="1" fill="#eb624a"/>
<rect x="32" y="24" width="1" height="1" fill="#ea604b"/>
<rect x="33" y="24" width="1" height="1" fill="#130208"/>
<rect x="39" y="24" width="1" height="1" fill="#66694d"/>
<rect x="40" y="24" width="1" height="1" fill="#050408"/>
<rect x="45" y="24" width="1" height="1" fill="#030406"/>
<rect x="14" y="25" width="1" height="1" fill="#1b0004"/>
<rect x="15" y="25" width="1" height="1" fill="#bc5d49"/>
<rect x="16" y="25" width="1" height="1" fill="#e86450"/>
<rect x="17" y="25" width="1" height="1" fill="#fbf6b3"/>
<rect x="18" y="25" width="1" height="1" fill="#fdf6ad"/>
<rect x="19" y="25" width="1" height="1" fill="#fbf7ad"/>
<rect x="20" y="25" width="1" height="1" fill="#fef6ae"/>
<rect x="21" y="25" width="1" height="1" fill="#fdf6ae"/>
<rect x="22" y="25" width="1" height="1" fill="#f8f9a7"/>
<rect x="23" y="25" width="1" height="1" fill="#c45f5f"/>
<rect x="24" y="25" width="1" height="1" fill="#c02e2f"/>
<rect x="25" y="25" width="1" height="1" fill="#ea6149"/>
<rect x="26" y="25" width="3" height="1" fill="#eb624a"/>
<rect x="29" y="25" width="1" height="1" fill="#e66349"/>
<rect x="30" y="25" width="1" height="1" fill="#380000"/>
<rect x="31" y="25" width="1" height="1" fill="#ea6049"/>
<rect x="32" y="25" width="1" height="1" fill="#ec634a"/>
<rect x="33" y="25" width="1" height="1" fill="#f06047"/>
<rect x="34" y="25" width="1" height="1" fill="#d2685b"/>
<rect x="35" y="25" width="1" height="1" fill="#636464"/>
<rect x="16" y="26" width="1" height="1" fill="#765955"/>
<rect x="17" y="26" width="1" height="1" fill="#611a21"/>
<rect x="18" y="26" width="1" height="1" fill="#fef5a5"/>
<rect x="19" y="26" width="1" height="1" fill="#fef6ac"/>
<rect x="20" y="26" width="1" height="1" fill="#fdf6ab"/>
<rect x="21" y="26" width="1" height="1" fill="#fef3af"/>
<rect x="22" y="26" width="1" height="1" fill="#dfac75"/>
<rect x="23" y="26" width="1" height="1" fill="#e9ac7b"/>
<rect x="24" y="26" width="1" height="1" fill="#e5a87d"/>
<rect x="25" y="26" width="1" height="1" fill="#e8a97f"/>
<rect x="26" y="26" width="1" height="1" fill="#e8614e"/>
<rect x="27" y="26" width="1" height="1" fill="#e8624c"/>
<rect x="28" y="26" width="1" height="1" fill="#e8634c"/>
<rect x="29" y="26" width="1" height="1" fill="#ea5f4e"/>
<rect x="30" y="26" width="1" height="1" fill="#c5444c"/>
<rect x="31" y="26" width="1" height="1" fill="#de5247"/>
<rect x="32" y="26" width="1" height="1" fill="#ec624a"/>
<rect x="33" y="26" width="1" height="1" fill="#eb624a"/>
<rect x="34" y="26" width="1" height="1" fill="#ea624c"/>
<rect x="35" y="26" width="1" height="1" fill="#b84f41"/>
<rect x="36" y="26" width="1" height="1" fill="#697674"/>
<rect x="18" y="27" width="1" height="1" fill="#06070b"/>
<rect x="19" y="27" width="1" height="1" fill="#bbbb9a"/>
<rect x="20" y="27" width="1" height="1" fill="#e9c3a0"/>
<rect x="21" y="27" width="1" height="1" fill="#d56f4d"/>
<rect x="22" y="27" width="1" height="1" fill="#fcedb0"/>
<rect x="23" y="27" width="1" height="1" fill="#fcf5ab"/>
<rect x="24" y="27" width="1" height="1" fill="#f4f9ab"/>
<rect x="25" y="27" width="1" height="1" fill="#fdf3a1"/>
<rect x="26" y="27" width="1" height="1" fill="#f8db77"/>
<rect x="27" y="27" width="1" height="1" fill="#fcd17a"/>
<rect x="28" y="27" width="1" height="1" fill="#ac2f2d"/>
<rect x="29" y="27" width="1" height="1" fill="#0c0108"/>
<rect x="30" y="27" width="1" height="1" fill="#e6624b"/>
<rect x="31" y="27" width="1" height="1" fill="#eb6148"/>
<rect x="32" y="27" width="1" height="1" fill="#ed634b"/>
<rect x="33" y="27" width="1" height="1" fill="#ea6148"/>
<rect x="34" y="27" width="1" height="1" fill="#ee6048"/>
<rect x="35" y="27" width="1" height="1" fill="#ec614c"/>
<rect x="36" y="27" width="1" height="1" fill="#aa3142"/>
<rect x="18" y="28" width="1" height="1" fill="#060604"/>
<rect x="19" y="28" width="1" height="1" fill="#fafafd"/>
<rect x="21" y="28" width="1" height="1" fill="#040702"/>
<rect x="22" y="28" width="1" height="1" fill="#080403"/>
<rect x="23" y="28" width="1" height="1" fill="#020905"/>
<rect x="24" y="28" width="1" height="1" fill="#080603"/>
<rect x="25" y="28" width="1" height="1" fill="#0a0104"/>
<rect x="26" y="28" width="1" height="1" fill="#080202"/>
<rect x="27" y="28" width="1" height="1" fill="#040502"/>
<rect x="28" y="28" width="1" height="1" fill="#080304"/>
<rect x="29" y="28" width="1" height="1" fill="#05010a"/>
<rect x="30" y="28" width="1" height="1" fill="#ed604c"/>
<rect x="31" y="28" width="1" height="1" fill="#ef5f4c"/>
<rect x="32" y="28" width="1" height="1" fill="#cb655d"/>
<rect x="33" y="28" width="1" height="1" fill="#b0283b"/>
<rect x="34" y="28" width="2" height="1" fill="#eb624a"/>
<rect x="36" y="28" width="1" height="1" fill="#f05c54"/>
<rect x="37" y="28" width="1" height="1" fill="#0c0308"/>
<rect x="18" y="29" width="1" height="1" fill="#141513"/>
<rect x="19" y="29" width="1" height="1" fill="#b58d74"/>
<rect x="20" y="29" width="1" height="1" fill="#a47e6b"/>
<rect x="21" y="29" width="1" height="1" fill="#fcfae9"/>
<rect x="22" y="29" width="1" height="1" fill="#18100f"/>
<rect x="23" y="29" width="1" height="1" fill="#3f4644"/>
<rect x="24" y="29" width="1" height="1" fill="#c51e41"/>
<rect x="25" y="29" width="1" height="1" fill="#bd1f3e"/>
<rect x="26" y="29" width="1" height="1" fill="#390108"/>
<rect x="29" y="29" width="1" height="1" fill="#0c0306"/>
<rect x="30" y="29" width="1" height="1" fill="#e8614e"/>
<rect x="31" y="29" width="1" height="1" fill="#85372e"/>
<rect x="32" y="29" width="1" height="1" fill="#1a120f"/>
<rect x="33" y="29" width="1" height="1" fill="#b3263f"/>
<rect x="34" y="29" width="2" height="1" fill="#eb624a"/>
<rect x="36" y="29" width="1" height="1" fill="#ec6148"/>
<rect x="37" y="29" width="1" height="1" fill="#060201"/>
<rect x="19" y="30" width="1" height="1" fill="#8b7164"/>
<rect x="20" y="30" width="1" height="1" fill="#f9a369"/>
<rect x="21" y="30" width="1" height="1" fill="#744d37"/>
<rect x="22" y="30" width="1" height="1" fill="#0e0302"/>
<rect x="23" y="30" width="1" height="1" fill="#cf8b5d"/>
<rect x="24" y="30" width="1" height="1" fill="#bb4d52"/>
<rect x="25" y="30" width="1" height="1" fill="#632130"/>
<rect x="29" y="30" width="1" height="1" fill="#f6a66a"/>
<rect x="30" y="30" width="1" height="1" fill="#e26849"/>
<rect x="31" y="30" width="1" height="1" fill="#4e2321"/>
<rect x="32" y="30" width="1" height="1" fill="#f1a965"/>
<rect x="33" y="30" width="1" height="1" fill="#d99a80"/>
<rect x="34" y="30" width="1" height="1" fill="#eb624a"/>
<rect x="35" y="30" width="1" height="1" fill="#ec634b"/>
<rect x="36" y="30" width="1" height="1" fill="#ec6249"/>
<rect x="37" y="30" width="1" height="1" fill="#080402"/>
<rect x="19" y="31" width="1" height="1" fill="#040207"/>
<rect x="20" y="31" width="1" height="1" fill="#4d312b"/>
<rect x="21" y="31" width="1" height="1" fill="#faa46a"/>
<rect x="22" y="31" width="1" height="1" fill="#fb9e63"/>
<rect x="23" y="31" width="1" height="1" fill="#b07355"/>
<rect x="24" y="31" width="1" height="1" fill="#b98e79"/>
<rect x="25" y="31" width="1" height="1" fill="#fbfae9"/>
<rect x="26" y="31" width="1" height="1" fill="#eea878"/>
<rect x="27" y="31" width="1" height="1" fill="#f4a662"/>
<rect x="28" y="31" width="1" height="1" fill="#eaa96b"/>
<rect x="29" y="31" width="1" height="1" fill="#fbf5af"/>
<rect x="30" y="31" width="1" height="1" fill="#f9f6ae"/>
<rect x="31" y="31" width="1" height="1" fill="#050103"/>
<rect x="32" y="31" width="1" height="1" fill="#191003"/>
<rect x="33" y="31" width="1" height="1" fill="#f4dd75"/>
<rect x="34" y="31" width="1" height="1" fill="#e56a4c"/>
<rect x="35" y="31" width="1" height="1" fill="#eb634b"/>
<rect x="36" y="31" width="1" height="1" fill="#eb6348"/>
<rect x="37" y="31" width="1" height="1" fill="#080202"/>
<rect x="21" y="32" width="1" height="1" fill="#070403"/>
<rect x="22" y="32" width="1" height="1" fill="#efa97a"/>
<rect x="23" y="32" width="1" height="1" fill="#f5a56b"/>
<rect x="24" y="32" width="1" height="1" fill="#060309"/>
<rect x="25" y="32" width="1" height="1" fill="#0a0501"/>
<rect x="26" y="32" width="1" height="1" fill="#faf6a8"/>
<rect x="27" y="32" width="1" height="1" fill="#f9f3ad"/>
<rect x="28" y="32" width="1" height="1" fill="#2b2618"/>
<rect x="29" y="32" width="1" height="1" fill="#fcf2b8"/>
<rect x="30" y="32" width="1" height="1" fill="#0c0600"/>
<rect x="31" y="32" width="1" height="1" fill="#040200"/>
<rect x="32" y="32" width="1" height="1" fill="#1a0d01"/>
<rect x="33" y="32" width="1" height="1" fill="#f9f6ad"/>
<rect x="34" y="32" width="1" height="1" fill="#fbf5ac"/>
<rect x="35" y="32" width="1" height="1" fill="#ed614d"/>
<rect x="36" y="32" width="1" height="1" fill="#ec6148"/>
<rect x="37" y="32" width="1" height="1" fill="#060202"/>
<rect x="8" y="33" width="1" height="1" fill="#242527"/>
<rect x="23" y="33" width="1" height="1" fill="#574d49"/>
<rect x="24" y="33" width="1" height="1" fill="#f9eee2"/>
<rect x="25" y="33" width="1" height="1" fill="#2d2a20"/>
<rect x="26" y="33" width="1" height="1" fill="#2d2a1d"/>
<rect x="27" y="33" width="1" height="1" fill="#81806f"/>
<rect x="28" y="33" width="1" height="1" fill="#dcdba1"/>
<rect x="32" y="33" width="1" height="1" fill="#97223c"/>
<rect x="33" y="33" width="1" height="1" fill="#b24445"/>
<rect x="34" y="33" width="1" height="1" fill="#ac4b41"/>
<rect x="35" y="33" width="2" height="1" fill="#ea6249"/>
<rect x="37" y="33" width="1" height="1" fill="#080304"/>
<rect x="7" y="34" width="1" height="1" fill="#5d624b"/>
<rect x="8" y="34" width="1" height="1" fill="#7f7e63"/>
<rect x="23" y="34" width="1" height="1" fill="#737373"/>
<rect x="24" y="34" width="1" height="1" fill="#484848"/>
<rect x="26" y="34" width="1" height="1" fill="#5f5f5a"/>
<rect x="27" y="34" width="1" height="1" fill="#c4c19a"/>
<rect x="28" y="34" width="1" height="1" fill="#4a4947"/>
<rect x="31" y="34" width="1" height="1" fill="#704d53"/>
<rect x="32" y="34" width="1" height="1" fill="#b42940"/>
<rect x="33" y="34" width="1" height="1" fill="#fcf2b3"/>
<rect x="34" y="34" width="1" height="1" fill="#f8f6aa"/>
<rect x="35" y="34" width="1" height="1" fill="#c76057"/>
<rect x="36" y="34" width="1" height="1" fill="#aa2940"/>
<rect x="7" y="35" width="1" height="1" fill="#e9a57e"/>
<rect x="8" y="35" width="1" height="1" fill="#fcf2ac"/>
<rect x="9" y="35" width="1" height="1" fill="#050408"/>
<rect x="10" y="35" width="1" height="1" fill="#080202"/>
<rect x="11" y="35" width="1" height="1" fill="#030403"/>
<rect x="12" y="35" width="1" height="1" fill="#5c5f5d"/>
<rect x="26" y="35" width="1" height="1" fill="#fbfcf9"/>
<rect x="30" y="35" width="1" height="1" fill="#130603"/>
<rect x="31" y="35" width="1" height="1" fill="#b82043"/>
<rect x="32" y="35" width="1" height="1" fill="#9c3c2b"/>
<rect x="33" y="35" width="1" height="1" fill="#fdf1af"/>
<rect x="34" y="35" width="1" height="1" fill="#fbf6af"/>
<rect x="35" y="35" width="1" height="1" fill="#ce9274"/>
<rect x="36" y="35" width="1" height="1" fill="#080704"/>
<rect x="7" y="36" width="1" height="1" fill="#0d0501"/>
<rect x="8" y="36" width="1" height="1" fill="#e8644a"/>
<rect x="9" y="36" width="1" height="1" fill="#df654f"/>
<rect x="10" y="36" width="1" height="1" fill="#e3664f"/>
<rect x="11" y="36" width="1" height="1" fill="#fde0a8"/>
<rect x="12" y="36" width="1" height="1" fill="#f6f7b5"/>
<rect x="13" y="36" width="1" height="1" fill="#faf0a7"/>
<rect x="14" y="36" width="1" height="1" fill="#0c0102"/>
<rect x="29" y="36" width="1" height="1" fill="#130201"/>
<rect x="30" y="36" width="1" height="1" fill="#bc1f41"/>
<rect x="31" y="36" width="1" height="1" fill="#bf2040"/>
<rect x="32" y="36" width="1" height="1" fill="#fcf6a8"/>
<rect x="33" y="36" width="1" height="1" fill="#f9f3ad"/>
<rect x="34" y="36" width="1" height="1" fill="#de6348"/>
<rect x="35" y="36" width="1" height="1" fill="#656762"/>
<rect x="8" y="37" width="1" height="1" fill="#545a58"/>
<rect x="9" y="37" width="1" height="1" fill="#b74f49"/>
<rect x="10" y="37" width="1" height="1" fill="#e2875d"/>
<rect x="11" y="37" width="1" height="1" fill="#e2845e"/>
<rect x="12" y="37" width="1" height="1" fill="#f5d299"/>
<rect x="13" y="37" width="1" height="1" fill="#e3855b"/>
<rect x="14" y="37" width="1" height="1" fill="#f9f7a9"/>
<rect x="15" y="37" width="1" height="1" fill="#574942"/>
<rect x="27" y="37" width="1" height="1" fill="#737073"/>
<rect x="28" y="37" width="1" height="1" fill="#482d37"/>
<rect x="29" y="37" width="1" height="1" fill="#d75251"/>
<rect x="30" y="37" width="1" height="1" fill="#df554f"/>
<rect x="31" y="37" width="1" height="1" fill="#e5a680"/>
<rect x="32" y="37" width="1" height="1" fill="#fbf6b2"/>
<rect x="33" y="37" width="1" height="1" fill="#f4de8a"/>
<rect x="8" y="38" width="1" height="1" fill="#5a302d"/>
<rect x="9" y="38" width="1" height="1" fill="#a44c43"/>
<rect x="10" y="38" width="1" height="1" fill="#ec6047"/>
<rect x="11" y="38" width="1" height="1" fill="#fca16a"/>
<rect x="12" y="38" width="1" height="1" fill="#86493e"/>
<rect x="13" y="38" width="1" height="1" fill="#371215"/>
<rect x="14" y="38" width="1" height="1" fill="#9c4f43"/>
<rect x="15" y="38" width="1" height="1" fill="#e3925f"/>
<rect x="16" y="38" width="1" height="1" fill="#5c4847"/>
<rect x="26" y="38" width="1" height="1" fill="#541b19"/>
<rect x="27" y="38" width="1" height="1" fill="#ab4b3f"/>
<rect x="28" y="38" width="1" height="1" fill="#f1604a"/>
<rect x="29" y="38" width="1" height="1" fill="#e9654b"/>
<rect x="30" y="38" width="1" height="1" fill="#fdd47a"/>
<rect x="31" y="38" width="1" height="1" fill="#e8b165"/>
<rect x="32" y="38" width="1" height="1" fill="#975842"/>
<rect x="33" y="38" width="1" height="1" fill="#3c3c3a"/>
<rect x="10" y="39" width="1" height="1" fill="#090101"/>
<rect x="11" y="39" width="1" height="1" fill="#fba26f"/>
<rect x="12" y="39" width="1" height="1" fill="#fea36a"/>
<rect x="13" y="39" width="1" height="1" fill="#1b0200"/>
<rect x="14" y="39" width="1" height="1" fill="#b1243b"/>
<rect x="15" y="39" width="1" height="1" fill="#2e0708"/>
<rect x="16" y="39" width="1" height="1" fill="#0f0201"/>
<rect x="17" y="39" width="1" height="1" fill="#0f0101"/>
<rect x="18" y="39" width="2" height="1" fill="#0e0000"/>
<rect x="20" y="39" width="1" height="1" fill="#140203"/>
<rect x="21" y="39" width="1" height="1" fill="#0a0201"/>
<rect x="22" y="39" width="1" height="1" fill="#da6a5c"/>
<rect x="23" y="39" width="1" height="1" fill="#e9614b"/>
<rect x="24" y="39" width="1" height="1" fill="#ea6249"/>
<rect x="25" y="39" width="1" height="1" fill="#d66748"/>
<rect x="26" y="39" width="1" height="1" fill="#e66249"/>
<rect x="27" y="39" width="1" height="1" fill="#e56248"/>
<rect x="28" y="39" width="1" height="1" fill="#f9bf77"/>
<rect x="29" y="39" width="1" height="1" fill="#d56b53"/>
<rect x="30" y="39" width="1" height="1" fill="#100603"/>
<rect x="31" y="39" width="1" height="1" fill="#010004"/>
<rect x="11" y="40" width="1" height="1" fill="#181417"/>
<rect x="12" y="40" width="1" height="1" fill="#794b33"/>
<rect x="13" y="40" width="1" height="1" fill="#f9a369"/>
<rect x="14" y="40" width="1" height="1" fill="#df6451"/>
<rect x="15" y="40" width="1" height="1" fill="#be5c56"/>
<rect x="16" y="40" width="1" height="1" fill="#f2a86a"/>
<rect x="17" y="40" width="1" height="1" fill="#f5d87e"/>
<rect x="18" y="40" width="1" height="1" fill="#f6d877"/>
<rect x="19" y="40" width="1" height="1" fill="#f6b076"/>
<rect x="20" y="40" width="1" height="1" fill="#f3b473"/>
<rect x="21" y="40" width="1" height="1" fill="#f3f6b4"/>
<rect x="22" y="40" width="1" height="1" fill="#f5f8ae"/>
<rect x="23" y="40" width="1" height="1" fill="#efaa6c"/>
<rect x="24" y="40" width="1" height="1" fill="#fcd679"/>
<rect x="25" y="40" width="1" height="1" fill="#0c0307"/>
<rect x="26" y="40" width="2" height="1" fill="#040404"/>
<rect x="28" y="40" width="1" height="1" fill="#1a1b1d"/>
</svg>
    `
  },
  {
    id: "dusk-colossus",
    name: "Dusk Colossus",
    svg: `
      <svg viewBox="0 0 40 35" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
<rect x="4" y="0" width="1" height="1" fill="#070809"/>
<rect x="5" y="0" width="1" height="1" fill="#09090a"/>
<rect x="6" y="0" width="1" height="1" fill="#858889"/>
<rect x="16" y="0" width="1" height="1" fill="#050706"/>
<rect x="17" y="0" width="1" height="1" fill="#090808"/>
<rect x="4" y="1" width="1" height="1" fill="#0b0909"/>
<rect x="5" y="1" width="1" height="1" fill="#d5cab5"/>
<rect x="6" y="1" width="1" height="1" fill="#59564c"/>
<rect x="7" y="1" width="1" height="1" fill="#696b66"/>
<rect x="15" y="1" width="1" height="1" fill="#0b0b0b"/>
<rect x="16" y="1" width="1" height="1" fill="#f8f8f8"/>
<rect x="17" y="1" width="1" height="1" fill="#0a0a0a"/>
<rect x="4" y="2" width="1" height="1" fill="#09080a"/>
<rect x="5" y="2" width="1" height="1" fill="#e1cbae"/>
<rect x="6" y="2" width="1" height="1" fill="#e4d3ad"/>
<rect x="7" y="2" width="1" height="1" fill="#868178"/>
<rect x="8" y="2" width="1" height="1" fill="#8c8f8f"/>
<rect x="13" y="2" width="1" height="1" fill="#2e2827"/>
<rect x="14" y="2" width="1" height="1" fill="#292b29"/>
<rect x="16" y="2" width="1" height="1" fill="#fefefe"/>
<rect x="17" y="2" width="1" height="1" fill="#0c0a0b"/>
<rect x="4" y="3" width="1" height="1" fill="#0c090c"/>
<rect x="5" y="3" width="1" height="1" fill="#e0caaf"/>
<rect x="6" y="3" width="1" height="1" fill="#5e5344"/>
<rect x="7" y="3" width="1" height="1" fill="#110f0c"/>
<rect x="8" y="3" width="1" height="1" fill="#0f0c0e"/>
<rect x="9" y="3" width="1" height="1" fill="#0c0c0e"/>
<rect x="10" y="3" width="2" height="1" fill="#0c0c0f"/>
<rect x="12" y="3" width="1" height="1" fill="#0c0909"/>
<rect x="13" y="3" width="1" height="1" fill="#eaddc1"/>
<rect x="14" y="3" width="1" height="1" fill="#f5f5f6"/>
<rect x="15" y="3" width="1" height="1" fill="#fefefe"/>
<rect x="16" y="3" width="1" height="1" fill="#ffffff"/>
<rect x="17" y="3" width="1" height="1" fill="#0c0b0b"/>
<rect x="4" y="4" width="1" height="1" fill="#0a090a"/>
<rect x="5" y="4" width="1" height="1" fill="#3e3833"/>
<rect x="6" y="4" width="1" height="1" fill="#73402e"/>
<rect x="7" y="4" width="1" height="1" fill="#a14b20"/>
<rect x="8" y="4" width="1" height="1" fill="#b95828"/>
<rect x="9" y="4" width="2" height="1" fill="#ba5928"/>
<rect x="11" y="4" width="1" height="1" fill="#b45727"/>
<rect x="12" y="4" width="1" height="1" fill="#804022"/>
<rect x="13" y="4" width="1" height="1" fill="#f9f4e4"/>
<rect x="14" y="4" width="1" height="1" fill="#fffeff"/>
<rect x="15" y="4" width="1" height="1" fill="#fcfcfc"/>
<rect x="16" y="4" width="1" height="1" fill="#404040"/>
<rect x="4" y="5" width="1" height="1" fill="#0a0908"/>
<rect x="5" y="5" width="1" height="1" fill="#5e2f21"/>
<rect x="6" y="5" width="1" height="1" fill="#b6491f"/>
<rect x="7" y="5" width="1" height="1" fill="#e55f1a"/>
<rect x="8" y="5" width="1" height="1" fill="#ed631b"/>
<rect x="9" y="5" width="1" height="1" fill="#ef651c"/>
<rect x="10" y="5" width="1" height="1" fill="#ef641d"/>
<rect x="11" y="5" width="1" height="1" fill="#ee621e"/>
<rect x="12" y="5" width="1" height="1" fill="#cf5c1e"/>
<rect x="13" y="5" width="1" height="1" fill="#d79e74"/>
<rect x="14" y="5" width="1" height="1" fill="#fbfafb"/>
<rect x="15" y="5" width="1" height="1" fill="#6b6b69"/>
<rect x="16" y="5" width="1" height="1" fill="#0d0b0c"/>
<rect x="24" y="5" width="1" height="1" fill="#5c605f"/>
<rect x="25" y="5" width="1" height="1" fill="#615f5f"/>
<rect x="4" y="6" width="1" height="1" fill="#0e090b"/>
<rect x="5" y="6" width="1" height="1" fill="#974323"/>
<rect x="6" y="6" width="1" height="1" fill="#d85b1c"/>
<rect x="7" y="6" width="1" height="1" fill="#ed6619"/>
<rect x="8" y="6" width="1" height="1" fill="#ef641f"/>
<rect x="9" y="6" width="1" height="1" fill="#f0631f"/>
<rect x="10" y="6" width="1" height="1" fill="#ef651c"/>
<rect x="11" y="6" width="1" height="1" fill="#ef641c"/>
<rect x="12" y="6" width="1" height="1" fill="#ec6521"/>
<rect x="13" y="6" width="1" height="1" fill="#e16c26"/>
<rect x="14" y="6" width="1" height="1" fill="#d2b294"/>
<rect x="15" y="6" width="2" height="1" fill="#0d0b0c"/>
<rect x="17" y="6" width="1" height="1" fill="#808382"/>
<rect x="24" y="6" width="1" height="1" fill="#0a0b07"/>
<rect x="25" y="6" width="1" height="1" fill="#714e37"/>
<rect x="26" y="6" width="1" height="1" fill="#828485"/>
<rect x="3" y="7" width="1" height="1" fill="#767675"/>
<rect x="4" y="7" width="1" height="1" fill="#653323"/>
<rect x="5" y="7" width="1" height="1" fill="#a24720"/>
<rect x="6" y="7" width="1" height="1" fill="#d95921"/>
<rect x="7" y="7" width="1" height="1" fill="#f2631c"/>
<rect x="8" y="7" width="1" height="1" fill="#a14d1e"/>
<rect x="9" y="7" width="1" height="1" fill="#743920"/>
<rect x="10" y="7" width="1" height="1" fill="#914120"/>
<rect x="11" y="7" width="1" height="1" fill="#f1631e"/>
<rect x="12" y="7" width="1" height="1" fill="#ef6421"/>
<rect x="13" y="7" width="1" height="1" fill="#ec641c"/>
<rect x="14" y="7" width="1" height="1" fill="#d1531d"/>
<rect x="15" y="7" width="1" height="1" fill="#632a20"/>
<rect x="16" y="7" width="1" height="1" fill="#0b0c08"/>
<rect x="17" y="7" width="1" height="1" fill="#341d13"/>
<rect x="18" y="7" width="1" height="1" fill="#6b6a6c"/>
<rect x="23" y="7" width="1" height="1" fill="#6b6d6f"/>
<rect x="24" y="7" width="1" height="1" fill="#873b28"/>
<rect x="25" y="7" width="1" height="1" fill="#fca972"/>
<rect x="26" y="7" width="1" height="1" fill="#8e624e"/>
<rect x="27" y="7" width="1" height="1" fill="#696b6b"/>
<rect x="1" y="8" width="1" height="1" fill="#8d9092"/>
<rect x="2" y="8" width="1" height="1" fill="#898b8d"/>
<rect x="3" y="8" width="1" height="1" fill="#4c2b23"/>
<rect x="4" y="8" width="1" height="1" fill="#ad4a25"/>
<rect x="5" y="8" width="1" height="1" fill="#b64718"/>
<rect x="6" y="8" width="1" height="1" fill="#cd531e"/>
<rect x="7" y="8" width="1" height="1" fill="#bc511f"/>
<rect x="8" y="8" width="1" height="1" fill="#6c2f23"/>
<rect x="9" y="8" width="1" height="1" fill="#503a36"/>
<rect x="10" y="8" width="1" height="1" fill="#7b5e49"/>
<rect x="11" y="8" width="1" height="1" fill="#f06420"/>
<rect x="12" y="8" width="1" height="1" fill="#f0631f"/>
<rect x="13" y="8" width="1" height="1" fill="#ef6320"/>
<rect x="14" y="8" width="1" height="1" fill="#ef6420"/>
<rect x="15" y="8" width="1" height="1" fill="#c35215"/>
<rect x="16" y="8" width="1" height="1" fill="#0d0c0a"/>
<rect x="17" y="8" width="1" height="1" fill="#5d271e"/>
<rect x="18" y="8" width="1" height="1" fill="#311310"/>
<rect x="19" y="8" width="1" height="1" fill="#888b8b"/>
<rect x="23" y="8" width="1" height="1" fill="#0f0c0b"/>
<rect x="24" y="8" width="1" height="1" fill="#ed6620"/>
<rect x="25" y="8" width="1" height="1" fill="#fba56f"/>
<rect x="26" y="8" width="1" height="1" fill="#fba469"/>
<rect x="27" y="8" width="1" height="1" fill="#582815"/>
<rect x="28" y="8" width="1" height="1" fill="#8f908c"/>
<rect x="1" y="9" width="1" height="1" fill="#3a1910"/>
<rect x="2" y="9" width="1" height="1" fill="#3a1712"/>
<rect x="3" y="9" width="1" height="1" fill="#ae4a20"/>
<rect x="4" y="9" width="1" height="1" fill="#be4b16"/>
<rect x="5" y="9" width="1" height="1" fill="#c04b15"/>
<rect x="6" y="9" width="1" height="1" fill="#c14a13"/>
<rect x="7" y="9" width="1" height="1" fill="#7c371e"/>
<rect x="8" y="9" width="1" height="1" fill="#834c38"/>
<rect x="9" y="9" width="1" height="1" fill="#cf987b"/>
<rect x="10" y="9" width="1" height="1" fill="#f2c8a2"/>
<rect x="11" y="9" width="1" height="1" fill="#f1641b"/>
<rect x="12" y="9" width="1" height="1" fill="#ef641f"/>
<rect x="13" y="9" width="2" height="1" fill="#ef6421"/>
<rect x="15" y="9" width="1" height="1" fill="#eb6622"/>
<rect x="16" y="9" width="1" height="1" fill="#2f150f"/>
<rect x="17" y="9" width="1" height="1" fill="#532922"/>
<rect x="18" y="9" width="1" height="1" fill="#61261f"/>
<rect x="19" y="9" width="1" height="1" fill="#1c0d0b"/>
<rect x="23" y="9" width="1" height="1" fill="#321b13"/>
<rect x="24" y="9" width="1" height="1" fill="#f26220"/>
<rect x="25" y="9" width="1" height="1" fill="#d49469"/>
<rect x="26" y="9" width="1" height="1" fill="#faa56e"/>
<rect x="27" y="9" width="1" height="1" fill="#e8712b"/>
<rect x="28" y="9" width="1" height="1" fill="#38190f"/>
<rect x="0" y="10" width="1" height="1" fill="#0b0d0b"/>
<rect x="1" y="10" width="1" height="1" fill="#e8662a"/>
<rect x="2" y="10" width="1" height="1" fill="#f06322"/>
<rect x="3" y="10" width="1" height="1" fill="#e8641e"/>
<rect x="4" y="10" width="1" height="1" fill="#ec651e"/>
<rect x="5" y="10" width="1" height="1" fill="#ed661d"/>
<rect x="6" y="10" width="1" height="1" fill="#ee641f"/>
<rect x="7" y="10" width="1" height="1" fill="#ef8440"/>
<rect x="8" y="10" width="1" height="1" fill="#f6d5b5"/>
<rect x="9" y="10" width="1" height="1" fill="#eeba91"/>
<rect x="10" y="10" width="1" height="1" fill="#ef651f"/>
<rect x="11" y="10" width="1" height="1" fill="#f0641c"/>
<rect x="12" y="10" width="3" height="1" fill="#ef6421"/>
<rect x="15" y="10" width="1" height="1" fill="#ea641d"/>
<rect x="16" y="10" width="1" height="1" fill="#b84615"/>
<rect x="17" y="10" width="1" height="1" fill="#0f0b0a"/>
<rect x="18" y="10" width="1" height="1" fill="#5c2921"/>
<rect x="19" y="10" width="1" height="1" fill="#5b2a1c"/>
<rect x="20" y="10" width="1" height="1" fill="#150c08"/>
<rect x="22" y="10" width="1" height="1" fill="#170a05"/>
<rect x="23" y="10" width="1" height="1" fill="#eb651a"/>
<rect x="24" y="10" width="1" height="1" fill="#e0682a"/>
<rect x="25" y="10" width="1" height="1" fill="#120b0a"/>
<rect x="26" y="10" width="1" height="1" fill="#eea97a"/>
<rect x="27" y="10" width="1" height="1" fill="#fba46d"/>
<rect x="28" y="10" width="1" height="1" fill="#ee6222"/>
<rect x="29" y="10" width="1" height="1" fill="#210703"/>
<rect x="0" y="11" width="1" height="1" fill="#0d0b0c"/>
<rect x="1" y="11" width="1" height="1" fill="#b6451b"/>
<rect x="2" y="11" width="1" height="1" fill="#ea6524"/>
<rect x="3" y="11" width="1" height="1" fill="#c04711"/>
<rect x="4" y="11" width="1" height="1" fill="#eb6320"/>
<rect x="5" y="11" width="1" height="1" fill="#ef651c"/>
<rect x="6" y="11" width="1" height="1" fill="#ee641f"/>
<rect x="7" y="11" width="1" height="1" fill="#f1651c"/>
<rect x="8" y="11" width="1" height="1" fill="#e3671c"/>
<rect x="9" y="11" width="1" height="1" fill="#ec6722"/>
<rect x="10" y="11" width="1" height="1" fill="#f36121"/>
<rect x="11" y="11" width="1" height="1" fill="#f06421"/>
<rect x="12" y="11" width="3" height="1" fill="#ef6421"/>
<rect x="15" y="11" width="1" height="1" fill="#f0641f"/>
<rect x="16" y="11" width="1" height="1" fill="#f0651a"/>
<rect x="17" y="11" width="1" height="1" fill="#11080b"/>
<rect x="18" y="11" width="1" height="1" fill="#5e291f"/>
<rect x="19" y="11" width="1" height="1" fill="#62251c"/>
<rect x="20" y="11" width="1" height="1" fill="#5c291f"/>
<rect x="21" y="11" width="1" height="1" fill="#11070a"/>
<rect x="22" y="11" width="1" height="1" fill="#e66a1e"/>
<rect x="23" y="11" width="1" height="1" fill="#e16921"/>
<rect x="24" y="11" width="1" height="1" fill="#0e0a0a"/>
<rect x="25" y="11" width="1" height="1" fill="#fda574"/>
<rect x="26" y="11" width="1" height="1" fill="#0d0b11"/>
<rect x="27" y="11" width="1" height="1" fill="#f5a575"/>
<rect x="28" y="11" width="1" height="1" fill="#e26622"/>
<rect x="29" y="11" width="1" height="1" fill="#f1631c"/>
<rect x="30" y="11" width="1" height="1" fill="#0e0903"/>
<rect x="0" y="12" width="1" height="1" fill="#060708"/>
<rect x="1" y="12" width="1" height="1" fill="#e1662c"/>
<rect x="2" y="12" width="1" height="1" fill="#e16728"/>
<rect x="3" y="12" width="1" height="1" fill="#e36724"/>
<rect x="4" y="12" width="1" height="1" fill="#e46527"/>
<rect x="5" y="12" width="1" height="1" fill="#e46626"/>
<rect x="6" y="12" width="1" height="1" fill="#e06826"/>
<rect x="7" y="12" width="1" height="1" fill="#df672b"/>
<rect x="8" y="12" width="1" height="1" fill="#6a351b"/>
<rect x="9" y="12" width="1" height="1" fill="#753317"/>
<rect x="10" y="12" width="1" height="1" fill="#f1631e"/>
<rect x="11" y="12" width="1" height="1" fill="#f4621e"/>
<rect x="12" y="12" width="1" height="1" fill="#f26220"/>
<rect x="13" y="12" width="2" height="1" fill="#ef6421"/>
<rect x="15" y="12" width="1" height="1" fill="#f2631d"/>
<rect x="16" y="12" width="1" height="1" fill="#ef651d"/>
<rect x="17" y="12" width="1" height="1" fill="#b74613"/>
<rect x="18" y="12" width="1" height="1" fill="#0e0b05"/>
<rect x="19" y="12" width="1" height="1" fill="#5a2719"/>
<rect x="20" y="12" width="1" height="1" fill="#110706"/>
<rect x="21" y="12" width="1" height="1" fill="#f0651d"/>
<rect x="22" y="12" width="1" height="1" fill="#e06523"/>
<rect x="23" y="12" width="1" height="1" fill="#0b0809"/>
<rect x="24" y="12" width="1" height="1" fill="#f8a875"/>
<rect x="25" y="12" width="1" height="1" fill="#f9a96d"/>
<rect x="26" y="12" width="1" height="1" fill="#0d070a"/>
<rect x="27" y="12" width="1" height="1" fill="#eeaa78"/>
<rect x="28" y="12" width="1" height="1" fill="#faa975"/>
<rect x="29" y="12" width="1" height="1" fill="#e66722"/>
<rect x="30" y="12" width="1" height="1" fill="#230602"/>
<rect x="1" y="13" width="1" height="1" fill="#0a0b0b"/>
<rect x="2" y="13" width="1" height="1" fill="#0c0a0d"/>
<rect x="3" y="13" width="1" height="1" fill="#120809"/>
<rect x="4" y="13" width="1" height="1" fill="#11080d"/>
<rect x="5" y="13" width="1" height="1" fill="#100a0d"/>
<rect x="6" y="13" width="1" height="1" fill="#11080d"/>
<rect x="7" y="13" width="1" height="1" fill="#0f090d"/>
<rect x="8" y="13" width="1" height="1" fill="#944423"/>
<rect x="9" y="13" width="1" height="1" fill="#f3621d"/>
<rect x="10" y="13" width="1" height="1" fill="#e9641c"/>
<rect x="11" y="13" width="1" height="1" fill="#e86926"/>
<rect x="12" y="13" width="1" height="1" fill="#f0641f"/>
<rect x="13" y="13" width="1" height="1" fill="#f06522"/>
<rect x="14" y="13" width="1" height="1" fill="#ef6421"/>
<rect x="15" y="13" width="2" height="1" fill="#ef641f"/>
<rect x="17" y="13" width="1" height="1" fill="#eb6623"/>
<rect x="18" y="13" width="1" height="1" fill="#0e0a0a"/>
<rect x="19" y="13" width="1" height="1" fill="#5e2a1f"/>
<rect x="20" y="13" width="1" height="1" fill="#ed651a"/>
<rect x="21" y="13" width="1" height="1" fill="#e6671f"/>
<rect x="22" y="13" width="1" height="1" fill="#100f13"/>
<rect x="23" y="13" width="1" height="1" fill="#fbe2b3"/>
<rect x="24" y="13" width="1" height="1" fill="#fba574"/>
<rect x="25" y="13" width="1" height="1" fill="#fba972"/>
<rect x="26" y="13" width="1" height="1" fill="#f7a571"/>
<rect x="27" y="13" width="1" height="1" fill="#0f0d0f"/>
<rect x="28" y="13" width="1" height="1" fill="#f5ab7b"/>
<rect x="29" y="13" width="1" height="1" fill="#e3661e"/>
<rect x="30" y="13" width="1" height="1" fill="#f0641d"/>
<rect x="31" y="13" width="1" height="1" fill="#261005"/>
<rect x="2" y="14" width="1" height="1" fill="#0a0a0a"/>
<rect x="3" y="14" width="1" height="1" fill="#9e462a"/>
<rect x="4" y="14" width="1" height="1" fill="#e86721"/>
<rect x="5" y="14" width="1" height="1" fill="#f0661f"/>
<rect x="6" y="14" width="1" height="1" fill="#ee651f"/>
<rect x="7" y="14" width="1" height="1" fill="#ee661f"/>
<rect x="8" y="14" width="1" height="1" fill="#f0651e"/>
<rect x="9" y="14" width="1" height="1" fill="#f16720"/>
<rect x="10" y="14" width="1" height="1" fill="#b55c27"/>
<rect x="11" y="14" width="1" height="1" fill="#240a04"/>
<rect x="12" y="14" width="1" height="1" fill="#f0631c"/>
<rect x="13" y="14" width="2" height="1" fill="#ef6421"/>
<rect x="15" y="14" width="1" height="1" fill="#f1631f"/>
<rect x="16" y="14" width="1" height="1" fill="#f0641d"/>
<rect x="17" y="14" width="1" height="1" fill="#ea6520"/>
<rect x="18" y="14" width="1" height="1" fill="#b84618"/>
<rect x="19" y="14" width="1" height="1" fill="#0d0d0e"/>
<rect x="20" y="14" width="1" height="1" fill="#ee6623"/>
<rect x="21" y="14" width="1" height="1" fill="#0d090c"/>
<rect x="22" y="14" width="1" height="1" fill="#fbddb7"/>
<rect x="23" y="14" width="1" height="1" fill="#fbe5b4"/>
<rect x="24" y="14" width="1" height="1" fill="#f4a774"/>
<rect x="25" y="14" width="1" height="1" fill="#f9a76f"/>
<rect x="26" y="14" width="1" height="1" fill="#fedfb8"/>
<rect x="27" y="14" width="1" height="1" fill="#0e0a0c"/>
<rect x="28" y="14" width="1" height="1" fill="#f5a778"/>
<rect x="29" y="14" width="1" height="1" fill="#e66720"/>
<rect x="30" y="14" width="1" height="1" fill="#f6641c"/>
<rect x="31" y="14" width="1" height="1" fill="#230e09"/>
<rect x="3" y="15" width="1" height="1" fill="#1e1e21"/>
<rect x="4" y="15" width="1" height="1" fill="#0a0d0d"/>
<rect x="5" y="15" width="1" height="1" fill="#0e0d0b"/>
<rect x="6" y="15" width="1" height="1" fill="#0e0c0c"/>
<rect x="7" y="15" width="1" height="1" fill="#0e0d09"/>
<rect x="8" y="15" width="1" height="1" fill="#0d0e0a"/>
<rect x="9" y="15" width="1" height="1" fill="#0d0c0c"/>
<rect x="10" y="15" width="1" height="1" fill="#432e24"/>
<rect x="11" y="15" width="1" height="1" fill="#fb9f67"/>
<rect x="12" y="15" width="1" height="1" fill="#ef641a"/>
<rect x="13" y="15" width="1" height="1" fill="#ef641d"/>
<rect x="14" y="15" width="1" height="1" fill="#f06321"/>
<rect x="15" y="15" width="1" height="1" fill="#f2631f"/>
<rect x="16" y="15" width="1" height="1" fill="#f0641d"/>
<rect x="17" y="15" width="1" height="1" fill="#ef651e"/>
<rect x="18" y="15" width="1" height="1" fill="#ee671f"/>
<rect x="19" y="15" width="1" height="1" fill="#0c0c0b"/>
<rect x="20" y="15" width="1" height="1" fill="#f7a66d"/>
<rect x="21" y="15" width="1" height="1" fill="#f7a574"/>
<rect x="22" y="15" width="1" height="1" fill="#fce1b9"/>
<rect x="23" y="15" width="1" height="1" fill="#f8a46d"/>
<rect x="24" y="15" width="1" height="1" fill="#fae0b6"/>
<rect x="25" y="15" width="1" height="1" fill="#f9a76f"/>
<rect x="26" y="15" width="1" height="1" fill="#fedfb8"/>
<rect x="27" y="15" width="1" height="1" fill="#0c0b0c"/>
<rect x="28" y="15" width="1" height="1" fill="#f7a879"/>
<rect x="29" y="15" width="1" height="1" fill="#f9a56e"/>
<rect x="30" y="15" width="1" height="1" fill="#e96620"/>
<rect x="31" y="15" width="1" height="1" fill="#f0641d"/>
<rect x="32" y="15" width="1" height="1" fill="#442419"/>
<rect x="33" y="15" width="1" height="1" fill="#797b7d"/>
<rect x="7" y="16" width="1" height="1" fill="#787a7a"/>
<rect x="8" y="16" width="1" height="1" fill="#926f54"/>
<rect x="9" y="16" width="1" height="1" fill="#f3bd8c"/>
<rect x="10" y="16" width="1" height="1" fill="#fbe2b4"/>
<rect x="11" y="16" width="1" height="1" fill="#fddcae"/>
<rect x="12" y="16" width="1" height="1" fill="#fea26b"/>
<rect x="13" y="16" width="1" height="1" fill="#ef641d"/>
<rect x="14" y="16" width="1" height="1" fill="#ef641f"/>
<rect x="15" y="16" width="1" height="1" fill="#f06421"/>
<rect x="16" y="16" width="1" height="1" fill="#f0651c"/>
<rect x="17" y="16" width="1" height="1" fill="#b24516"/>
<rect x="18" y="16" width="1" height="1" fill="#e8641a"/>
<rect x="19" y="16" width="1" height="1" fill="#b7481b"/>
<rect x="20" y="16" width="1" height="1" fill="#0d0a05"/>
<rect x="21" y="16" width="1" height="1" fill="#fbe1b7"/>
<rect x="22" y="16" width="1" height="1" fill="#fbe2b7"/>
<rect x="23" y="16" width="1" height="1" fill="#fba672"/>
<rect x="24" y="16" width="1" height="1" fill="#fde4b8"/>
<rect x="25" y="16" width="1" height="1" fill="#faa66e"/>
<rect x="26" y="16" width="1" height="1" fill="#fee0b7"/>
<rect x="27" y="16" width="1" height="1" fill="#f9a570"/>
<rect x="28" y="16" width="1" height="1" fill="#070f0a"/>
<rect x="29" y="16" width="1" height="1" fill="#eaa97b"/>
<rect x="30" y="16" width="1" height="1" fill="#e96623"/>
<rect x="31" y="16" width="1" height="1" fill="#ef641d"/>
<rect x="32" y="16" width="1" height="1" fill="#41231a"/>
<rect x="33" y="16" width="1" height="1" fill="#797b7c"/>
<rect x="7" y="17" width="1" height="1" fill="#787d7b"/>
<rect x="8" y="17" width="1" height="1" fill="#0c0909"/>
<rect x="9" y="17" width="1" height="1" fill="#6d6558"/>
<rect x="10" y="17" width="1" height="1" fill="#fee0b9"/>
<rect x="11" y="17" width="1" height="1" fill="#fedbad"/>
<rect x="12" y="17" width="1" height="1" fill="#faa66d"/>
<rect x="13" y="17" width="1" height="1" fill="#f1651d"/>
<rect x="14" y="17" width="1" height="1" fill="#f0641e"/>
<rect x="15" y="17" width="1" height="1" fill="#ef641e"/>
<rect x="16" y="17" width="1" height="1" fill="#ef651b"/>
<rect x="17" y="17" width="1" height="1" fill="#0f0b0a"/>
<rect x="18" y="17" width="1" height="1" fill="#f1631e"/>
<rect x="19" y="17" width="1" height="1" fill="#ef631c"/>
<rect x="20" y="17" width="1" height="1" fill="#110b0e"/>
<rect x="21" y="17" width="1" height="1" fill="#f9a26b"/>
<rect x="22" y="17" width="1" height="1" fill="#faa672"/>
<rect x="23" y="17" width="1" height="1" fill="#f9e3b8"/>
<rect x="24" y="17" width="1" height="1" fill="#fde3b4"/>
<rect x="25" y="17" width="1" height="1" fill="#faa66d"/>
<rect x="26" y="17" width="1" height="1" fill="#fce2b4"/>
<rect x="27" y="17" width="1" height="1" fill="#fee1b5"/>
<rect x="28" y="17" width="1" height="1" fill="#0c080b"/>
<rect x="29" y="17" width="1" height="1" fill="#eaa77a"/>
<rect x="30" y="17" width="1" height="1" fill="#eb651d"/>
<rect x="31" y="17" width="1" height="1" fill="#ef651b"/>
<rect x="32" y="17" width="1" height="1" fill="#45261d"/>
<rect x="33" y="17" width="1" height="1" fill="#737d7a"/>
<rect x="6" y="18" width="1" height="1" fill="#524d4d"/>
<rect x="7" y="18" width="1" height="1" fill="#5d251a"/>
<rect x="8" y="18" width="1" height="1" fill="#512711"/>
<rect x="9" y="18" width="1" height="1" fill="#703218"/>
<rect x="10" y="18" width="1" height="1" fill="#f0651c"/>
<rect x="11" y="18" width="1" height="1" fill="#eb6321"/>
<rect x="12" y="18" width="1" height="1" fill="#ba451a"/>
<rect x="13" y="18" width="1" height="1" fill="#ec631e"/>
<rect x="14" y="18" width="1" height="1" fill="#b64918"/>
<rect x="15" y="18" width="1" height="1" fill="#ef651d"/>
<rect x="16" y="18" width="1" height="1" fill="#ef651c"/>
<rect x="17" y="18" width="1" height="1" fill="#0c0b0a"/>
<rect x="18" y="18" width="1" height="1" fill="#f1631a"/>
<rect x="19" y="18" width="1" height="1" fill="#f46120"/>
<rect x="20" y="18" width="1" height="1" fill="#ed6521"/>
<rect x="21" y="18" width="1" height="1" fill="#0a0d0b"/>
<rect x="22" y="18" width="1" height="1" fill="#f7a770"/>
<rect x="23" y="18" width="1" height="1" fill="#f7e0b2"/>
<rect x="24" y="18" width="1" height="1" fill="#fce1b1"/>
<rect x="25" y="18" width="1" height="1" fill="#f8a670"/>
<rect x="26" y="18" width="1" height="1" fill="#fee0b9"/>
<rect x="27" y="18" width="1" height="1" fill="#fbe1b5"/>
<rect x="28" y="18" width="1" height="1" fill="#f4a570"/>
<rect x="29" y="18" width="1" height="1" fill="#11080f"/>
<rect x="30" y="18" width="1" height="1" fill="#f3a977"/>
<rect x="31" y="18" width="1" height="1" fill="#e76b26"/>
<rect x="32" y="18" width="1" height="1" fill="#ee631c"/>
<rect x="33" y="18" width="1" height="1" fill="#6d381e"/>
<rect x="34" y="18" width="1" height="1" fill="#8d8f91"/>
<rect x="6" y="19" width="1" height="1" fill="#504e50"/>
<rect x="7" y="19" width="1" height="1" fill="#592819"/>
<rect x="8" y="19" width="1" height="1" fill="#512712"/>
<rect x="9" y="19" width="1" height="1" fill="#706658"/>
<rect x="10" y="19" width="1" height="1" fill="#ffe0b7"/>
<rect x="11" y="19" width="1" height="1" fill="#fee0b7"/>
<rect x="12" y="19" width="1" height="1" fill="#fde1b1"/>
<rect x="13" y="19" width="1" height="1" fill="#a54b26"/>
<rect x="14" y="19" width="1" height="1" fill="#13090f"/>
<rect x="15" y="19" width="1" height="1" fill="#f0641c"/>
<rect x="16" y="19" width="1" height="1" fill="#ef651c"/>
<rect x="17" y="19" width="1" height="1" fill="#0b0b0a"/>
<rect x="18" y="19" width="1" height="1" fill="#f2621c"/>
<rect x="19" y="19" width="1" height="1" fill="#f3631d"/>
<rect x="20" y="19" width="1" height="1" fill="#ee641d"/>
<rect x="21" y="19" width="1" height="1" fill="#b34718"/>
<rect x="22" y="19" width="1" height="1" fill="#110c0a"/>
<rect x="23" y="19" width="1" height="1" fill="#0e0c0c"/>
<rect x="24" y="19" width="1" height="1" fill="#0c0b0b"/>
<rect x="25" y="19" width="1" height="1" fill="#0e0b09"/>
<rect x="26" y="19" width="1" height="1" fill="#fde4bc"/>
<rect x="27" y="19" width="1" height="1" fill="#fde1b7"/>
<rect x="28" y="19" width="1" height="1" fill="#f6a86f"/>
<rect x="29" y="19" width="1" height="1" fill="#100908"/>
<rect x="30" y="19" width="1" height="1" fill="#f4a87a"/>
<rect x="31" y="19" width="1" height="1" fill="#ed6728"/>
<rect x="32" y="19" width="1" height="1" fill="#ee6419"/>
<rect x="33" y="19" width="1" height="1" fill="#71371d"/>
<rect x="34" y="19" width="1" height="1" fill="#8c9091"/>
<rect x="4" y="20" width="1" height="1" fill="#080908"/>
<rect x="5" y="20" width="1" height="1" fill="#0d0b0c"/>
<rect x="6" y="20" width="1" height="1" fill="#7d341f"/>
<rect x="7" y="20" width="1" height="1" fill="#b5471a"/>
<rect x="8" y="20" width="1" height="1" fill="#512714"/>
<rect x="9" y="20" width="1" height="1" fill="#6e6456"/>
<rect x="10" y="20" width="1" height="1" fill="#fddfb6"/>
<rect x="11" y="20" width="1" height="1" fill="#f2d8b7"/>
<rect x="12" y="20" width="1" height="1" fill="#13090a"/>
<rect x="13" y="20" width="1" height="1" fill="#160b00"/>
<rect x="14" y="20" width="1" height="1" fill="#ef641f"/>
<rect x="15" y="20" width="1" height="1" fill="#ef651b"/>
<rect x="16" y="20" width="1" height="1" fill="#ef651a"/>
<rect x="17" y="20" width="1" height="1" fill="#0f0c0c"/>
<rect x="18" y="20" width="1" height="1" fill="#ef641e"/>
<rect x="19" y="20" width="1" height="1" fill="#f06420"/>
<rect x="20" y="20" width="1" height="1" fill="#ed6320"/>
<rect x="21" y="20" width="1" height="1" fill="#f06518"/>
<rect x="22" y="20" width="1" height="1" fill="#0e0e0a"/>
<rect x="26" y="20" width="1" height="1" fill="#0c0c11"/>
<rect x="27" y="20" width="1" height="1" fill="#0a0c0f"/>
<rect x="28" y="20" width="1" height="1" fill="#eeaa78"/>
<rect x="29" y="20" width="1" height="1" fill="#110807"/>
<rect x="30" y="20" width="1" height="1" fill="#f4a87a"/>
<rect x="31" y="20" width="1" height="1" fill="#ed6826"/>
<rect x="32" y="20" width="1" height="1" fill="#eb6519"/>
<rect x="33" y="20" width="1" height="1" fill="#70381d"/>
<rect x="34" y="20" width="1" height="1" fill="#8c9091"/>
<rect x="3" y="21" width="1" height="1" fill="#1e1c20"/>
<rect x="4" y="21" width="1" height="1" fill="#f8e3c2"/>
<rect x="5" y="21" width="1" height="1" fill="#b35e32"/>
<rect x="6" y="21" width="1" height="1" fill="#b2481c"/>
<rect x="7" y="21" width="1" height="1" fill="#b5471b"/>
<rect x="8" y="21" width="1" height="1" fill="#4d2814"/>
<rect x="9" y="21" width="1" height="1" fill="#6c3217"/>
<rect x="10" y="21" width="1" height="1" fill="#e06021"/>
<rect x="11" y="21" width="1" height="1" fill="#a75326"/>
<rect x="12" y="21" width="1" height="1" fill="#faf8f1"/>
<rect x="13" y="21" width="1" height="1" fill="#ed671a"/>
<rect x="14" y="21" width="1" height="1" fill="#f3621c"/>
<rect x="15" y="21" width="1" height="1" fill="#eb6821"/>
<rect x="16" y="21" width="1" height="1" fill="#0a0a0e"/>
<rect x="17" y="21" width="1" height="1" fill="#b34a1a"/>
<rect x="18" y="21" width="1" height="1" fill="#ee651e"/>
<rect x="19" y="21" width="1" height="1" fill="#ef651c"/>
<rect x="20" y="21" width="1" height="1" fill="#ef651d"/>
<rect x="21" y="21" width="1" height="1" fill="#ef651a"/>
<rect x="22" y="21" width="1" height="1" fill="#100c08"/>
<rect x="28" y="21" width="1" height="1" fill="#090709"/>
<rect x="29" y="21" width="1" height="1" fill="#0d0910"/>
<rect x="30" y="21" width="1" height="1" fill="#f3a877"/>
<rect x="31" y="21" width="1" height="1" fill="#eb6926"/>
<rect x="32" y="21" width="1" height="1" fill="#ef641c"/>
<rect x="33" y="21" width="1" height="1" fill="#73361d"/>
<rect x="34" y="21" width="1" height="1" fill="#8c9091"/>
<rect x="2" y="22" width="1" height="1" fill="#0a0a0a"/>
<rect x="3" y="22" width="1" height="1" fill="#9b4727"/>
<rect x="4" y="22" width="1" height="1" fill="#b8451c"/>
<rect x="5" y="22" width="1" height="1" fill="#b9441c"/>
<rect x="6" y="22" width="1" height="1" fill="#b5471b"/>
<rect x="7" y="22" width="1" height="1" fill="#682a19"/>
<rect x="8" y="22" width="1" height="1" fill="#9e6c52"/>
<rect x="9" y="22" width="1" height="1" fill="#f7bd89"/>
<rect x="10" y="22" width="1" height="1" fill="#fce2b6"/>
<rect x="11" y="22" width="1" height="1" fill="#eddcb9"/>
<rect x="12" y="22" width="1" height="1" fill="#0d090b"/>
<rect x="13" y="22" width="1" height="1" fill="#ed661b"/>
<rect x="14" y="22" width="1" height="1" fill="#e26723"/>
<rect x="15" y="22" width="1" height="1" fill="#0c0a0a"/>
<rect x="16" y="22" width="1" height="1" fill="#b3451c"/>
<rect x="17" y="22" width="1" height="1" fill="#f46318"/>
<rect x="18" y="22" width="1" height="1" fill="#ee6521"/>
<rect x="19" y="22" width="1" height="1" fill="#ef6420"/>
<rect x="20" y="22" width="1" height="1" fill="#ee631d"/>
<rect x="21" y="22" width="1" height="1" fill="#ef6518"/>
<rect x="22" y="22" width="1" height="1" fill="#b14a14"/>
<rect x="23" y="22" width="1" height="1" fill="#0e0a0a"/>
<rect x="30" y="22" width="1" height="1" fill="#090b0c"/>
<rect x="31" y="22" width="1" height="1" fill="#e0a17b"/>
<rect x="32" y="22" width="1" height="1" fill="#ed762e"/>
<rect x="33" y="22" width="1" height="1" fill="#70371d"/>
<rect x="34" y="22" width="1" height="1" fill="#8c9091"/>
<rect x="2" y="23" width="1" height="1" fill="#0b0a0c"/>
<rect x="3" y="23" width="1" height="1" fill="#edece7"/>
<rect x="4" y="23" width="1" height="1" fill="#a5471c"/>
<rect x="5" y="23" width="1" height="1" fill="#b54819"/>
<rect x="6" y="23" width="1" height="1" fill="#3f1f19"/>
<rect x="7" y="23" width="1" height="1" fill="#837765"/>
<rect x="8" y="23" width="1" height="1" fill="#fce4b6"/>
<rect x="9" y="23" width="1" height="1" fill="#fde3b2"/>
<rect x="10" y="23" width="1" height="1" fill="#ffdfb7"/>
<rect x="11" y="23" width="1" height="1" fill="#f7e2be"/>
<rect x="12" y="23" width="1" height="1" fill="#f9fbee"/>
<rect x="13" y="23" width="1" height="1" fill="#dc682b"/>
<rect x="14" y="23" width="1" height="1" fill="#090e07"/>
<rect x="15" y="23" width="1" height="1" fill="#b54514"/>
<rect x="16" y="23" width="1" height="1" fill="#ec651d"/>
<rect x="17" y="23" width="1" height="1" fill="#eb6616"/>
<rect x="18" y="23" width="1" height="1" fill="#f1631a"/>
<rect x="19" y="23" width="1" height="1" fill="#f06320"/>
<rect x="20" y="23" width="1" height="1" fill="#ee6320"/>
<rect x="21" y="23" width="1" height="1" fill="#ef641f"/>
<rect x="22" y="23" width="1" height="1" fill="#ec661b"/>
<rect x="23" y="23" width="1" height="1" fill="#0e0c0e"/>
<rect x="30" y="23" width="1" height="1" fill="#0a0a08"/>
<rect x="31" y="23" width="1" height="1" fill="#e1a07b"/>
<rect x="32" y="23" width="1" height="1" fill="#44332a"/>
<rect x="33" y="23" width="1" height="1" fill="#767b7b"/>
<rect x="3" y="24" width="1" height="1" fill="#1d201f"/>
<rect x="4" y="24" width="1" height="1" fill="#0d0b0b"/>
<rect x="5" y="24" width="1" height="1" fill="#0e0c0b"/>
<rect x="6" y="24" width="1" height="1" fill="#110c11"/>
<rect x="7" y="24" width="1" height="1" fill="#57281a"/>
<rect x="8" y="24" width="1" height="1" fill="#d35a1d"/>
<rect x="9" y="24" width="2" height="1" fill="#ef641c"/>
<rect x="11" y="24" width="1" height="1" fill="#d66428"/>
<rect x="12" y="24" width="1" height="1" fill="#100c10"/>
<rect x="13" y="24" width="1" height="1" fill="#1b0a0a"/>
<rect x="14" y="24" width="1" height="1" fill="#b34615"/>
<rect x="15" y="24" width="1" height="1" fill="#b5471c"/>
<rect x="16" y="24" width="1" height="1" fill="#0a0e0e"/>
<rect x="17" y="24" width="1" height="1" fill="#120a0b"/>
<rect x="18" y="24" width="1" height="1" fill="#b5451c"/>
<rect x="19" y="24" width="1" height="1" fill="#f06320"/>
<rect x="20" y="24" width="1" height="1" fill="#ee6320"/>
<rect x="21" y="24" width="1" height="1" fill="#ef6421"/>
<rect x="22" y="24" width="1" height="1" fill="#ec661c"/>
<rect x="23" y="24" width="1" height="1" fill="#100a0e"/>
<rect x="30" y="24" width="1" height="1" fill="#0c0c0b"/>
<rect x="31" y="24" width="1" height="1" fill="#0d0d0d"/>
<rect x="32" y="24" width="1" height="1" fill="#9fa19e"/>
<rect x="2" y="25" width="1" height="1" fill="#090a0a"/>
<rect x="3" y="25" width="1" height="1" fill="#d3612e"/>
<rect x="4" y="25" width="1" height="1" fill="#ee6624"/>
<rect x="5" y="25" width="1" height="1" fill="#f0661f"/>
<rect x="6" y="25" width="1" height="1" fill="#c5531c"/>
<rect x="7" y="25" width="1" height="1" fill="#ce8e62"/>
<rect x="8" y="25" width="1" height="1" fill="#fee1b3"/>
<rect x="9" y="25" width="1" height="1" fill="#fce1ba"/>
<rect x="10" y="25" width="1" height="1" fill="#fde1b7"/>
<rect x="11" y="25" width="1" height="1" fill="#fde1b3"/>
<rect x="12" y="25" width="1" height="1" fill="#f9e2b8"/>
<rect x="13" y="25" width="1" height="1" fill="#fadfb4"/>
<rect x="14" y="25" width="1" height="1" fill="#ae4a1d"/>
<rect x="15" y="25" width="1" height="1" fill="#0e0d07"/>
<rect x="16" y="25" width="1" height="1" fill="#ef661f"/>
<rect x="17" y="25" width="1" height="1" fill="#f1651d"/>
<rect x="18" y="25" width="1" height="1" fill="#ef6522"/>
<rect x="19" y="25" width="1" height="1" fill="#ee641f"/>
<rect x="20" y="25" width="1" height="1" fill="#ee6320"/>
<rect x="21" y="25" width="1" height="1" fill="#ef6421"/>
<rect x="22" y="25" width="1" height="1" fill="#ec661c"/>
<rect x="23" y="25" width="1" height="1" fill="#100a0e"/>
<rect x="1" y="26" width="1" height="1" fill="#0d0909"/>
<rect x="2" y="26" width="1" height="1" fill="#de6a2d"/>
<rect x="3" y="26" width="1" height="1" fill="#f2651a"/>
<rect x="4" y="26" width="1" height="1" fill="#ee6523"/>
<rect x="5" y="26" width="1" height="1" fill="#ef651f"/>
<rect x="6" y="26" width="1" height="1" fill="#c5521b"/>
<rect x="7" y="26" width="1" height="1" fill="#ce8e61"/>
<rect x="8" y="26" width="1" height="1" fill="#ffe0b7"/>
<rect x="9" y="26" width="1" height="1" fill="#fee0b7"/>
<rect x="10" y="26" width="1" height="1" fill="#ffdfb8"/>
<rect x="11" y="26" width="1" height="1" fill="#fee0b7"/>
<rect x="12" y="26" width="1" height="1" fill="#fde1b8"/>
<rect x="13" y="26" width="1" height="1" fill="#f2e2b9"/>
<rect x="14" y="26" width="1" height="1" fill="#170400"/>
<rect x="15" y="26" width="1" height="1" fill="#e96523"/>
<rect x="16" y="26" width="1" height="1" fill="#ed651d"/>
<rect x="17" y="26" width="1" height="1" fill="#ef651d"/>
<rect x="18" y="26" width="1" height="1" fill="#ef641f"/>
<rect x="19" y="26" width="3" height="1" fill="#ef6421"/>
<rect x="22" y="26" width="1" height="1" fill="#ed651c"/>
<rect x="23" y="26" width="1" height="1" fill="#ad491e"/>
<rect x="24" y="26" width="1" height="1" fill="#0e0e0a"/>
<rect x="38" y="26" width="1" height="1" fill="#0d0c0d"/>
<rect x="39" y="26" width="1" height="1" fill="#0d0e0e"/>
<rect x="1" y="27" width="1" height="1" fill="#0b0b0d"/>
<rect x="2" y="27" width="1" height="1" fill="#e1662b"/>
<rect x="3" y="27" width="1" height="1" fill="#f0641b"/>
<rect x="4" y="27" width="1" height="1" fill="#ec6520"/>
<rect x="5" y="27" width="1" height="1" fill="#ef651f"/>
<rect x="6" y="27" width="1" height="1" fill="#c35417"/>
<rect x="7" y="27" width="1" height="1" fill="#a94518"/>
<rect x="8" y="27" width="1" height="1" fill="#c95a1d"/>
<rect x="9" y="27" width="1" height="1" fill="#df661f"/>
<rect x="10" y="27" width="1" height="1" fill="#e4631f"/>
<rect x="11" y="27" width="1" height="1" fill="#e3641f"/>
<rect x="12" y="27" width="1" height="1" fill="#dd6523"/>
<rect x="13" y="27" width="1" height="1" fill="#9c4b25"/>
<rect x="14" y="27" width="1" height="1" fill="#130508"/>
<rect x="15" y="27" width="1" height="1" fill="#ec661c"/>
<rect x="16" y="27" width="1" height="1" fill="#ef651a"/>
<rect x="17" y="27" width="1" height="1" fill="#ef651d"/>
<rect x="18" y="27" width="1" height="1" fill="#ef6421"/>
<rect x="19" y="27" width="1" height="1" fill="#f06421"/>
<rect x="20" y="27" width="1" height="1" fill="#ee6320"/>
<rect x="21" y="27" width="1" height="1" fill="#ef6421"/>
<rect x="22" y="27" width="1" height="1" fill="#ed6420"/>
<rect x="23" y="27" width="1" height="1" fill="#ef641e"/>
<rect x="24" y="27" width="1" height="1" fill="#5c291d"/>
<rect x="25" y="27" width="1" height="1" fill="#060807"/>
<rect x="26" y="27" width="1" height="1" fill="#080b0a"/>
<rect x="35" y="27" width="1" height="1" fill="#707371"/>
<rect x="36" y="27" width="1" height="1" fill="#0a090a"/>
<rect x="37" y="27" width="1" height="1" fill="#26100b"/>
<rect x="38" y="27" width="1" height="1" fill="#7f4326"/>
<rect x="39" y="27" width="1" height="1" fill="#0d0f0e"/>
<rect x="1" y="28" width="1" height="1" fill="#10090c"/>
<rect x="2" y="28" width="1" height="1" fill="#e36629"/>
<rect x="3" y="28" width="2" height="1" fill="#ef6421"/>
<rect x="5" y="28" width="1" height="1" fill="#ee6521"/>
<rect x="6" y="28" width="1" height="1" fill="#c85118"/>
<rect x="7" y="28" width="1" height="1" fill="#d38358"/>
<rect x="8" y="28" width="1" height="1" fill="#fad7a8"/>
<rect x="9" y="28" width="1" height="1" fill="#fdd7a2"/>
<rect x="10" y="28" width="1" height="1" fill="#fdd6a3"/>
<rect x="11" y="28" width="1" height="1" fill="#fed6a3"/>
<rect x="12" y="28" width="1" height="1" fill="#fed9a3"/>
<rect x="13" y="28" width="1" height="1" fill="#f5d0ae"/>
<rect x="14" y="28" width="1" height="1" fill="#0f0807"/>
<rect x="15" y="28" width="1" height="1" fill="#ef6422"/>
<rect x="16" y="28" width="1" height="1" fill="#ef651b"/>
<rect x="17" y="28" width="1" height="1" fill="#ef651e"/>
<rect x="18" y="28" width="2" height="1" fill="#ef6421"/>
<rect x="20" y="28" width="1" height="1" fill="#ee6320"/>
<rect x="21" y="28" width="1" height="1" fill="#ef6421"/>
<rect x="22" y="28" width="1" height="1" fill="#ef641d"/>
<rect x="23" y="28" width="1" height="1" fill="#f26220"/>
<rect x="24" y="28" width="1" height="1" fill="#63291f"/>
<rect x="25" y="28" width="1" height="1" fill="#a24721"/>
<rect x="26" y="28" width="1" height="1" fill="#a44621"/>
<rect x="27" y="28" width="1" height="1" fill="#181813"/>
<rect x="28" y="28" width="1" height="1" fill="#181312"/>
<rect x="33" y="28" width="1" height="1" fill="#687071"/>
<rect x="34" y="28" width="1" height="1" fill="#1a1416"/>
<rect x="35" y="28" width="1" height="1" fill="#734127"/>
<rect x="36" y="28" width="1" height="1" fill="#d6642a"/>
<rect x="37" y="28" width="1" height="1" fill="#d76429"/>
<rect x="38" y="28" width="1" height="1" fill="#ac5725"/>
<rect x="39" y="28" width="1" height="1" fill="#0d0f0d"/>
<rect x="1" y="29" width="1" height="1" fill="#0e090c"/>
<rect x="2" y="29" width="1" height="1" fill="#e2672c"/>
<rect x="3" y="29" width="1" height="1" fill="#eb6319"/>
<rect x="4" y="29" width="1" height="1" fill="#f2641b"/>
<rect x="5" y="29" width="1" height="1" fill="#c64c14"/>
<rect x="6" y="29" width="1" height="1" fill="#b34b16"/>
<rect x="7" y="29" width="1" height="1" fill="#ce8d60"/>
<rect x="8" y="29" width="1" height="1" fill="#fce0b6"/>
<rect x="9" y="29" width="1" height="1" fill="#fde0b5"/>
<rect x="10" y="29" width="1" height="1" fill="#fde2b5"/>
<rect x="11" y="29" width="1" height="1" fill="#fde1b6"/>
<rect x="12" y="29" width="1" height="1" fill="#fedbb2"/>
<rect x="13" y="29" width="1" height="1" fill="#e6ab80"/>
<rect x="14" y="29" width="1" height="1" fill="#0f0606"/>
<rect x="15" y="29" width="1" height="1" fill="#ee641a"/>
<rect x="16" y="29" width="1" height="1" fill="#ef641b"/>
<rect x="17" y="29" width="2" height="1" fill="#ee631f"/>
<rect x="19" y="29" width="1" height="1" fill="#ed631f"/>
<rect x="20" y="29" width="1" height="1" fill="#ee6320"/>
<rect x="21" y="29" width="1" height="1" fill="#ed631e"/>
<rect x="22" y="29" width="1" height="1" fill="#ee6420"/>
<rect x="23" y="29" width="1" height="1" fill="#f1601e"/>
<rect x="24" y="29" width="1" height="1" fill="#61271c"/>
<rect x="25" y="29" width="1" height="1" fill="#b6451e"/>
<rect x="26" y="29" width="1" height="1" fill="#eb6623"/>
<rect x="27" y="29" width="1" height="1" fill="#dd6929"/>
<rect x="28" y="29" width="1" height="1" fill="#aa491a"/>
<rect x="29" y="29" width="1" height="1" fill="#160807"/>
<rect x="30" y="29" width="1" height="1" fill="#070a0f"/>
<rect x="31" y="29" width="1" height="1" fill="#0a0a0b"/>
<rect x="32" y="29" width="1" height="1" fill="#0d0a0b"/>
<rect x="33" y="29" width="1" height="1" fill="#81462a"/>
<rect x="34" y="29" width="1" height="1" fill="#df692c"/>
<rect x="35" y="29" width="1" height="1" fill="#e46623"/>
<rect x="36" y="29" width="1" height="1" fill="#ee641a"/>
<rect x="37" y="29" width="1" height="1" fill="#cf612b"/>
<rect x="38" y="29" width="1" height="1" fill="#44383a"/>
<rect x="2" y="30" width="1" height="1" fill="#33130b"/>
<rect x="3" y="30" width="1" height="1" fill="#ac4723"/>
<rect x="4" y="30" width="1" height="1" fill="#be491b"/>
<rect x="5" y="30" width="1" height="1" fill="#b54616"/>
<rect x="6" y="30" width="1" height="1" fill="#592616"/>
<rect x="7" y="30" width="1" height="1" fill="#886047"/>
<rect x="8" y="30" width="1" height="1" fill="#f5cc9c"/>
<rect x="9" y="30" width="1" height="1" fill="#fedfb6"/>
<rect x="10" y="30" width="1" height="1" fill="#fee1b7"/>
<rect x="11" y="30" width="1" height="1" fill="#fbdaac"/>
<rect x="12" y="30" width="1" height="1" fill="#f5ad79"/>
<rect x="13" y="30" width="1" height="1" fill="#e8722e"/>
<rect x="14" y="30" width="1" height="1" fill="#c4613a"/>
<rect x="15" y="30" width="1" height="1" fill="#35180a"/>
<rect x="16" y="30" width="1" height="1" fill="#c14815"/>
<rect x="17" y="30" width="2" height="1" fill="#f0651c"/>
<rect x="19" y="30" width="1" height="1" fill="#ef651c"/>
<rect x="20" y="30" width="1" height="1" fill="#ee6419"/>
<rect x="21" y="30" width="1" height="1" fill="#ef651d"/>
<rect x="22" y="30" width="1" height="1" fill="#f06322"/>
<rect x="23" y="30" width="1" height="1" fill="#f36122"/>
<rect x="24" y="30" width="1" height="1" fill="#61271f"/>
<rect x="25" y="30" width="1" height="1" fill="#b34716"/>
<rect x="26" y="30" width="1" height="1" fill="#ef651b"/>
<rect x="27" y="30" width="1" height="1" fill="#ee651d"/>
<rect x="28" y="30" width="1" height="1" fill="#e66122"/>
<rect x="29" y="30" width="1" height="1" fill="#c95f28"/>
<rect x="30" y="30" width="1" height="1" fill="#c9602d"/>
<rect x="31" y="30" width="1" height="1" fill="#c8612a"/>
<rect x="32" y="30" width="1" height="1" fill="#c7602b"/>
<rect x="33" y="30" width="1" height="1" fill="#dd6325"/>
<rect x="34" y="30" width="1" height="1" fill="#ee651b"/>
<rect x="35" y="30" width="1" height="1" fill="#d65515"/>
<rect x="36" y="30" width="1" height="1" fill="#953d1f"/>
<rect x="37" y="30" width="1" height="1" fill="#3c271c"/>
<rect x="1" y="31" width="1" height="1" fill="#4e4c4f"/>
<rect x="2" y="31" width="1" height="1" fill="#110c0e"/>
<rect x="3" y="31" width="1" height="1" fill="#362119"/>
<rect x="4" y="31" width="1" height="1" fill="#401e15"/>
<rect x="5" y="31" width="1" height="1" fill="#a44224"/>
<rect x="6" y="31" width="1" height="1" fill="#432016"/>
<rect x="7" y="31" width="1" height="1" fill="#78422c"/>
<rect x="8" y="31" width="1" height="1" fill="#f09d64"/>
<rect x="9" y="31" width="1" height="1" fill="#f6b783"/>
<rect x="10" y="31" width="1" height="1" fill="#f6b785"/>
<rect x="11" y="31" width="1" height="1" fill="#f6b279"/>
<rect x="12" y="31" width="1" height="1" fill="#ec7730"/>
<rect x="13" y="31" width="1" height="1" fill="#dd6a2a"/>
<rect x="14" y="31" width="1" height="1" fill="#522a22"/>
<rect x="15" y="31" width="1" height="1" fill="#0e0c0d"/>
<rect x="16" y="31" width="1" height="1" fill="#422018"/>
<rect x="17" y="31" width="1" height="1" fill="#502b1a"/>
<rect x="18" y="31" width="1" height="1" fill="#55281a"/>
<rect x="19" y="31" width="1" height="1" fill="#4d261e"/>
<rect x="20" y="31" width="1" height="1" fill="#c95117"/>
<rect x="21" y="31" width="1" height="1" fill="#ef641b"/>
<rect x="22" y="31" width="1" height="1" fill="#ec6520"/>
<rect x="23" y="31" width="1" height="1" fill="#f36120"/>
<rect x="24" y="31" width="1" height="1" fill="#64271e"/>
<rect x="25" y="31" width="1" height="1" fill="#b64819"/>
<rect x="26" y="31" width="1" height="1" fill="#c75120"/>
<rect x="27" y="31" width="1" height="1" fill="#ed6622"/>
<rect x="28" y="31" width="1" height="1" fill="#ee671c"/>
<rect x="29" y="31" width="1" height="1" fill="#ed651e"/>
<rect x="30" y="31" width="1" height="1" fill="#ee651e"/>
<rect x="31" y="31" width="1" height="1" fill="#ee651a"/>
<rect x="32" y="31" width="1" height="1" fill="#ef641c"/>
<rect x="33" y="31" width="1" height="1" fill="#da5919"/>
<rect x="34" y="31" width="1" height="1" fill="#7d321a"/>
<rect x="35" y="31" width="1" height="1" fill="#4d2718"/>
<rect x="36" y="31" width="1" height="1" fill="#56403c"/>
<rect x="37" y="31" width="1" height="1" fill="#969d9e"/>
<rect x="0" y="32" width="1" height="1" fill="#767c7a"/>
<rect x="1" y="32" width="1" height="1" fill="#847869"/>
<rect x="2" y="32" width="1" height="1" fill="#562d15"/>
<rect x="3" y="32" width="1" height="1" fill="#81705b"/>
<rect x="4" y="32" width="1" height="1" fill="#773f1f"/>
<rect x="5" y="32" width="1" height="1" fill="#c1541b"/>
<rect x="6" y="32" width="1" height="1" fill="#81381c"/>
<rect x="7" y="32" width="1" height="1" fill="#6e3724"/>
<rect x="8" y="32" width="1" height="1" fill="#c16938"/>
<rect x="9" y="32" width="1" height="1" fill="#ef8547"/>
<rect x="10" y="32" width="1" height="1" fill="#f18544"/>
<rect x="11" y="32" width="1" height="1" fill="#f18242"/>
<rect x="12" y="32" width="1" height="1" fill="#e96822"/>
<rect x="13" y="32" width="1" height="1" fill="#79422c"/>
<rect x="14" y="32" width="1" height="1" fill="#817f7e"/>
<rect x="15" y="32" width="1" height="1" fill="#5b2818"/>
<rect x="16" y="32" width="1" height="1" fill="#80827f"/>
<rect x="17" y="32" width="1" height="1" fill="#7e361e"/>
<rect x="18" y="32" width="1" height="1" fill="#7d3819"/>
<rect x="19" y="32" width="1" height="1" fill="#783a1e"/>
<rect x="20" y="32" width="1" height="1" fill="#cd5513"/>
<rect x="21" y="32" width="1" height="1" fill="#f1631f"/>
<rect x="22" y="32" width="1" height="1" fill="#ef641c"/>
<rect x="23" y="32" width="1" height="1" fill="#d6591d"/>
<rect x="24" y="32" width="1" height="1" fill="#5f2920"/>
<rect x="25" y="32" width="1" height="1" fill="#b8451b"/>
<rect x="26" y="32" width="1" height="1" fill="#b6471a"/>
<rect x="27" y="32" width="1" height="1" fill="#d45823"/>
<rect x="28" y="32" width="1" height="1" fill="#d4551f"/>
<rect x="29" y="32" width="1" height="1" fill="#d55721"/>
<rect x="30" y="32" width="1" height="1" fill="#d3571f"/>
<rect x="31" y="32" width="1" height="1" fill="#d4571f"/>
<rect x="32" y="32" width="1" height="1" fill="#964424"/>
<rect x="33" y="32" width="1" height="1" fill="#6e3520"/>
<rect x="34" y="32" width="1" height="1" fill="#685554"/>
<rect x="35" y="32" width="1" height="1" fill="#696e6d"/>
<rect x="36" y="32" width="1" height="1" fill="#888c8e"/>
<rect x="0" y="33" width="1" height="1" fill="#0e0c0d"/>
<rect x="1" y="33" width="1" height="1" fill="#655a4f"/>
<rect x="2" y="33" width="1" height="1" fill="#4d1f16"/>
<rect x="3" y="33" width="1" height="1" fill="#605340"/>
<rect x="4" y="33" width="1" height="1" fill="#5f2d1d"/>
<rect x="5" y="33" width="1" height="1" fill="#612b19"/>
<rect x="6" y="33" width="1" height="1" fill="#512514"/>
<rect x="7" y="33" width="1" height="1" fill="#2e1512"/>
<rect x="8" y="33" width="1" height="1" fill="#3e2014"/>
<rect x="9" y="33" width="1" height="1" fill="#632b1b"/>
<rect x="10" y="33" width="1" height="1" fill="#602b17"/>
<rect x="11" y="33" width="1" height="1" fill="#612c16"/>
<rect x="12" y="33" width="1" height="1" fill="#5b2c1a"/>
<rect x="13" y="33" width="1" height="1" fill="#0b0c0b"/>
<rect x="14" y="33" width="1" height="1" fill="#5c5f5d"/>
<rect x="15" y="33" width="1" height="1" fill="#4c2215"/>
<rect x="16" y="33" width="1" height="1" fill="#5d5d5d"/>
<rect x="17" y="33" width="1" height="1" fill="#61291a"/>
<rect x="18" y="33" width="1" height="1" fill="#5f2c19"/>
<rect x="19" y="33" width="1" height="1" fill="#602c18"/>
<rect x="20" y="33" width="1" height="1" fill="#5f2a17"/>
<rect x="21" y="33" width="1" height="1" fill="#602b17"/>
<rect x="22" y="33" width="1" height="1" fill="#612b17"/>
<rect x="23" y="33" width="1" height="1" fill="#4e2013"/>
<rect x="24" y="33" width="1" height="1" fill="#2e171d"/>
<rect x="25" y="33" width="1" height="1" fill="#4c2115"/>
<rect x="26" y="33" width="1" height="1" fill="#4d2115"/>
<rect x="27" y="33" width="1" height="1" fill="#4d2114"/>
<rect x="28" y="33" width="1" height="1" fill="#4e2213"/>
<rect x="29" y="33" width="1" height="1" fill="#4c2113"/>
<rect x="30" y="33" width="1" height="1" fill="#4c2114"/>
<rect x="31" y="33" width="1" height="1" fill="#4f2114"/>
<rect x="32" y="33" width="1" height="1" fill="#786f6e"/>
<rect x="33" y="33" width="1" height="1" fill="#838688"/>
<rect x="0" y="34" width="1" height="1" fill="#636465"/>
<rect x="1" y="34" width="1" height="1" fill="#626363"/>
<rect x="2" y="34" width="1" height="1" fill="#5f6463"/>
<rect x="3" y="34" width="1" height="1" fill="#5f6363"/>
<rect x="4" y="34" width="1" height="1" fill="#606563"/>
<rect x="5" y="34" width="1" height="1" fill="#606362"/>
<rect x="6" y="34" width="1" height="1" fill="#5f6265"/>
<rect x="7" y="34" width="1" height="1" fill="#5f6263"/>
<rect x="8" y="34" width="1" height="1" fill="#636162"/>
<rect x="9" y="34" width="1" height="1" fill="#5f6362"/>
<rect x="10" y="34" width="1" height="1" fill="#606364"/>
<rect x="11" y="34" width="1" height="1" fill="#606262"/>
<rect x="12" y="34" width="1" height="1" fill="#606462"/>
<rect x="13" y="34" width="1" height="1" fill="#616262"/>
<rect x="14" y="34" width="1" height="1" fill="#5f6363"/>
<rect x="15" y="34" width="1" height="1" fill="#606361"/>
<rect x="16" y="34" width="1" height="1" fill="#5f6364"/>
<rect x="17" y="34" width="1" height="1" fill="#636464"/>
<rect x="18" y="34" width="1" height="1" fill="#626365"/>
<rect x="19" y="34" width="1" height="1" fill="#5f6362"/>
<rect x="20" y="34" width="1" height="1" fill="#5f6364"/>
<rect x="21" y="34" width="1" height="1" fill="#5f6264"/>
<rect x="22" y="34" width="1" height="1" fill="#5f6364"/>
<rect x="23" y="34" width="1" height="1" fill="#5f6363"/>
<rect x="24" y="34" width="1" height="1" fill="#626361"/>
<rect x="25" y="34" width="1" height="1" fill="#636466"/>
<rect x="26" y="34" width="1" height="1" fill="#606566"/>
<rect x="27" y="34" width="1" height="1" fill="#606263"/>
<rect x="28" y="34" width="1" height="1" fill="#616462"/>
<rect x="29" y="34" width="1" height="1" fill="#606262"/>
<rect x="30" y="34" width="1" height="1" fill="#5f6462"/>
<rect x="31" y="34" width="1" height="1" fill="#606563"/>
</svg>
    `
  }
];


// 1.5. Player Character Outfits (T-18)
const PLAYER_OUTFITS = {
  scholar: {
    id: "scholar",
    name: "Novice Scholar",
    price: 0,
    svg: `<svg viewBox="0 0 24 64" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
<rect x="17" y="0" width="1" height="1" fill="#a2a2a4"/>
<rect x="16" y="1" width="1" height="1" fill="#311d24"/>
<rect x="17" y="1" width="1" height="1" fill="#bdbdc0"/>
<rect x="18" y="1" width="1" height="1" fill="#98979c"/>
<rect x="19" y="1" width="1" height="1" fill="#04000b"/>
<rect x="20" y="1" width="1" height="1" fill="#454546"/>
<rect x="11" y="2" width="1" height="1" fill="#050103"/>
<rect x="12" y="2" width="1" height="1" fill="#4d152c"/>
<rect x="13" y="2" width="1" height="1" fill="#441120"/>
<rect x="14" y="2" width="1" height="1" fill="#380f21"/>
<rect x="15" y="2" width="1" height="1" fill="#090312"/>
<rect x="16" y="2" width="1" height="1" fill="#2e202c"/>
<rect x="17" y="2" width="1" height="1" fill="#2a1c23"/>
<rect x="18" y="2" width="1" height="1" fill="#523433"/>
<rect x="19" y="2" width="1" height="1" fill="#0a0811"/>
<rect x="9" y="3" width="1" height="1" fill="#50454e"/>
<rect x="10" y="3" width="1" height="1" fill="#ab3339"/>
<rect x="11" y="3" width="1" height="1" fill="#bb2f30"/>
<rect x="12" y="3" width="1" height="1" fill="#af3234"/>
<rect x="13" y="3" width="1" height="1" fill="#942125"/>
<rect x="14" y="3" width="1" height="1" fill="#bb3029"/>
<rect x="15" y="3" width="1" height="1" fill="#b82f30"/>
<rect x="16" y="3" width="1" height="1" fill="#2f080b"/>
<rect x="17" y="3" width="1" height="1" fill="#463036"/>
<rect x="18" y="3" width="1" height="1" fill="#201424"/>
<rect x="8" y="4" width="1" height="1" fill="#767577"/>
<rect x="9" y="4" width="1" height="1" fill="#ba2d2b"/>
<rect x="10" y="4" width="1" height="1" fill="#c1312b"/>
<rect x="11" y="4" width="1" height="1" fill="#c02e2a"/>
<rect x="12" y="4" width="1" height="1" fill="#be2e2d"/>
<rect x="13" y="4" width="1" height="1" fill="#bf2e2d"/>
<rect x="14" y="4" width="1" height="1" fill="#8c1e2a"/>
<rect x="15" y="4" width="1" height="1" fill="#b22e30"/>
<rect x="16" y="4" width="1" height="1" fill="#871a30"/>
<rect x="17" y="4" width="1" height="1" fill="#130616"/>
<rect x="18" y="4" width="1" height="1" fill="#2d1f25"/>
<rect x="19" y="4" width="1" height="1" fill="#443133"/>
<rect x="20" y="4" width="1" height="1" fill="#0e0914"/>
<rect x="8" y="5" width="1" height="1" fill="#0d010b"/>
<rect x="9" y="5" width="1" height="1" fill="#80192e"/>
<rect x="10" y="5" width="1" height="1" fill="#9a2331"/>
<rect x="11" y="5" width="1" height="1" fill="#a92831"/>
<rect x="12" y="5" width="1" height="1" fill="#a72931"/>
<rect x="13" y="5" width="1" height="1" fill="#a02732"/>
<rect x="14" y="5" width="1" height="1" fill="#620e26"/>
<rect x="15" y="5" width="1" height="1" fill="#7d1a33"/>
<rect x="16" y="5" width="1" height="1" fill="#811931"/>
<rect x="17" y="5" width="1" height="1" fill="#440d20"/>
<rect x="18" y="5" width="1" height="1" fill="#452e32"/>
<rect x="19" y="5" width="1" height="1" fill="#03030f"/>
<rect x="20" y="5" width="1" height="1" fill="#58585d"/>
<rect x="21" y="5" width="1" height="1" fill="#606060"/>
<rect x="8" y="6" width="1" height="1" fill="#0e000b"/>
<rect x="9" y="6" width="1" height="1" fill="#801a32"/>
<rect x="10" y="6" width="1" height="1" fill="#801930"/>
<rect x="11" y="6" width="1" height="1" fill="#7f1a32"/>
<rect x="12" y="6" width="1" height="1" fill="#811834"/>
<rect x="13" y="6" width="1" height="1" fill="#801a31"/>
<rect x="14" y="6" width="1" height="1" fill="#7b1833"/>
<rect x="15" y="6" width="1" height="1" fill="#7b1a32"/>
<rect x="16" y="6" width="1" height="1" fill="#7e1a30"/>
<rect x="17" y="6" width="1" height="1" fill="#621530"/>
<rect x="18" y="6" width="1" height="1" fill="#231b2b"/>
<rect x="19" y="6" width="1" height="1" fill="#3d2c33"/>
<rect x="8" y="7" width="1" height="1" fill="#797479"/>
<rect x="9" y="7" width="1" height="1" fill="#7e1b32"/>
<rect x="10" y="7" width="1" height="1" fill="#7f1931"/>
<rect x="11" y="7" width="1" height="1" fill="#7b1b2f"/>
<rect x="12" y="7" width="1" height="1" fill="#831834"/>
<rect x="13" y="7" width="1" height="1" fill="#811a32"/>
<rect x="14" y="7" width="1" height="1" fill="#821833"/>
<rect x="15" y="7" width="1" height="1" fill="#781833"/>
<rect x="16" y="7" width="1" height="1" fill="#741a33"/>
<rect x="17" y="7" width="1" height="1" fill="#200e1f"/>
<rect x="18" y="7" width="1" height="1" fill="#271b26"/>
<rect x="19" y="7" width="1" height="1" fill="#1a161c"/>
<rect x="8" y="8" width="1" height="1" fill="#2a0612"/>
<rect x="9" y="8" width="1" height="1" fill="#96272f"/>
<rect x="10" y="8" width="1" height="1" fill="#982530"/>
<rect x="11" y="8" width="1" height="1" fill="#7b222c"/>
<rect x="12" y="8" width="1" height="1" fill="#460521"/>
<rect x="13" y="8" width="1" height="1" fill="#5b0d2a"/>
<rect x="14" y="8" width="1" height="1" fill="#5a0c27"/>
<rect x="15" y="8" width="1" height="1" fill="#15020f"/>
<rect x="16" y="8" width="1" height="1" fill="#261c25"/>
<rect x="17" y="8" width="1" height="1" fill="#11070a"/>
<rect x="18" y="8" width="1" height="1" fill="#2f202b"/>
<rect x="6" y="9" width="1" height="1" fill="#58575c"/>
<rect x="7" y="9" width="1" height="1" fill="#96272c"/>
<rect x="8" y="9" width="1" height="1" fill="#b3312c"/>
<rect x="9" y="9" width="1" height="1" fill="#bc2c2d"/>
<rect x="10" y="9" width="1" height="1" fill="#be2f2c"/>
<rect x="11" y="9" width="1" height="1" fill="#bb2f2d"/>
<rect x="12" y="9" width="1" height="1" fill="#b52c2f"/>
<rect x="13" y="9" width="1" height="1" fill="#7d242f"/>
<rect x="14" y="9" width="1" height="1" fill="#1c0f1e"/>
<rect x="15" y="9" width="1" height="1" fill="#c08168"/>
<rect x="16" y="9" width="1" height="1" fill="#251a2a"/>
<rect x="17" y="9" width="1" height="1" fill="#04010b"/>
<rect x="18" y="9" width="1" height="1" fill="#211e24"/>
<rect x="6" y="10" width="1" height="1" fill="#352d31"/>
<rect x="7" y="10" width="1" height="1" fill="#1f1820"/>
<rect x="8" y="10" width="1" height="1" fill="#060414"/>
<rect x="9" y="10" width="1" height="1" fill="#090017"/>
<rect x="10" y="10" width="1" height="1" fill="#4f1029"/>
<rect x="11" y="10" width="1" height="1" fill="#731b32"/>
<rect x="12" y="10" width="1" height="1" fill="#2a0c1c"/>
<rect x="13" y="10" width="1" height="1" fill="#1f1925"/>
<rect x="14" y="10" width="1" height="1" fill="#3a272b"/>
<rect x="15" y="10" width="1" height="1" fill="#b07b65"/>
<rect x="16" y="10" width="1" height="1" fill="#734f43"/>
<rect x="17" y="10" width="1" height="1" fill="#08010e"/>
<rect x="9" y="11" width="1" height="1" fill="#37262f"/>
<rect x="10" y="11" width="1" height="1" fill="#1e131e"/>
<rect x="11" y="11" width="1" height="1" fill="#1f1521"/>
<rect x="12" y="11" width="1" height="1" fill="#251a22"/>
<rect x="13" y="11" width="1" height="1" fill="#241822"/>
<rect x="14" y="11" width="1" height="1" fill="#201325"/>
<rect x="15" y="11" width="1" height="1" fill="#bb705c"/>
<rect x="16" y="11" width="1" height="1" fill="#e2a979"/>
<rect x="17" y="11" width="1" height="1" fill="#555154"/>
<rect x="8" y="12" width="1" height="1" fill="#838384"/>
<rect x="9" y="12" width="1" height="1" fill="#7d7b81"/>
<rect x="10" y="12" width="1" height="1" fill="#0d1630"/>
<rect x="11" y="12" width="1" height="1" fill="#101d3d"/>
<rect x="12" y="12" width="1" height="1" fill="#111f44"/>
<rect x="13" y="12" width="1" height="1" fill="#101c3a"/>
<rect x="14" y="12" width="1" height="1" fill="#9d6c57"/>
<rect x="15" y="12" width="1" height="1" fill="#a75d4f"/>
<rect x="16" y="12" width="1" height="1" fill="#c28a69"/>
<rect x="9" y="13" width="1" height="1" fill="#282933"/>
<rect x="10" y="13" width="1" height="1" fill="#8c9ebb"/>
<rect x="11" y="13" width="1" height="1" fill="#879cbb"/>
<rect x="12" y="13" width="1" height="1" fill="#869cbc"/>
<rect x="13" y="13" width="1" height="1" fill="#90a3be"/>
<rect x="14" y="13" width="1" height="1" fill="#677d91"/>
<rect x="15" y="13" width="1" height="1" fill="#130b1e"/>
<rect x="16" y="13" width="1" height="1" fill="#25232b"/>
<rect x="7" y="14" width="1" height="1" fill="#0c020c"/>
<rect x="8" y="14" width="1" height="1" fill="#492e2e"/>
<rect x="9" y="14" width="1" height="1" fill="#255497"/>
<rect x="10" y="14" width="1" height="1" fill="#1e5ea9"/>
<rect x="11" y="14" width="1" height="1" fill="#1b5ba7"/>
<rect x="12" y="14" width="1" height="1" fill="#1b5dac"/>
<rect x="13" y="14" width="1" height="1" fill="#235ba1"/>
<rect x="14" y="14" width="1" height="1" fill="#2c181b"/>
<rect x="15" y="14" width="1" height="1" fill="#865136"/>
<rect x="16" y="14" width="1" height="1" fill="#2e191f"/>
<rect x="17" y="14" width="1" height="1" fill="#00041b"/>
<rect x="18" y="14" width="1" height="1" fill="#232229"/>
<rect x="5" y="15" width="1" height="1" fill="#474948"/>
<rect x="6" y="15" width="1" height="1" fill="#205292"/>
<rect x="7" y="15" width="1" height="1" fill="#623c36"/>
<rect x="8" y="15" width="1" height="1" fill="#040824"/>
<rect x="9" y="15" width="1" height="1" fill="#2a5899"/>
<rect x="10" y="15" width="1" height="1" fill="#295a98"/>
<rect x="11" y="15" width="1" height="1" fill="#295b99"/>
<rect x="12" y="15" width="1" height="1" fill="#2a5999"/>
<rect x="13" y="15" width="1" height="1" fill="#39232b"/>
<rect x="14" y="15" width="1" height="1" fill="#754536"/>
<rect x="15" y="15" width="1" height="1" fill="#15234a"/>
<rect x="16" y="15" width="1" height="1" fill="#195dab"/>
<rect x="17" y="15" width="1" height="1" fill="#194286"/>
<rect x="19" y="15" width="1" height="1" fill="#030307"/>
<rect x="4" y="16" width="1" height="1" fill="#9e9e9e"/>
<rect x="5" y="16" width="1" height="1" fill="#7f8588"/>
<rect x="6" y="16" width="1" height="1" fill="#875031"/>
<rect x="7" y="16" width="1" height="1" fill="#945c3b"/>
<rect x="8" y="16" width="1" height="1" fill="#915636"/>
<rect x="9" y="16" width="1" height="1" fill="#895535"/>
<rect x="10" y="16" width="1" height="1" fill="#8b5436"/>
<rect x="11" y="16" width="1" height="1" fill="#8d573a"/>
<rect x="12" y="16" width="1" height="1" fill="#935a3c"/>
<rect x="13" y="16" width="1" height="1" fill="#4a2723"/>
<rect x="14" y="16" width="1" height="1" fill="#120514"/>
<rect x="15" y="16" width="1" height="1" fill="#1c519f"/>
<rect x="16" y="16" width="1" height="1" fill="#1e58a6"/>
<rect x="2" y="17" width="1" height="1" fill="#3a1b16"/>
<rect x="4" y="17" width="1" height="1" fill="#646662"/>
<rect x="5" y="17" width="1" height="1" fill="#472922"/>
<rect x="6" y="17" width="1" height="1" fill="#71422d"/>
<rect x="7" y="17" width="1" height="1" fill="#77432d"/>
<rect x="8" y="17" width="1" height="1" fill="#79432b"/>
<rect x="9" y="17" width="1" height="1" fill="#78442c"/>
<rect x="10" y="17" width="1" height="1" fill="#75432d"/>
<rect x="11" y="17" width="1" height="1" fill="#72432e"/>
<rect x="12" y="17" width="1" height="1" fill="#9e6a52"/>
<rect x="13" y="17" width="1" height="1" fill="#060011"/>
<rect x="14" y="17" width="1" height="1" fill="#35232a"/>
<rect x="15" y="17" width="1" height="1" fill="#1c4c95"/>
<rect x="16" y="17" width="1" height="1" fill="#6a7088"/>
<rect x="20" y="17" width="1" height="1" fill="#060509"/>
<rect x="1" y="18" width="1" height="1" fill="#d79a82"/>
<rect x="2" y="18" width="1" height="1" fill="#e09b78"/>
<rect x="3" y="18" width="1" height="1" fill="#663a39"/>
<rect x="4" y="18" width="1" height="1" fill="#e4e6e2"/>
<rect x="5" y="18" width="1" height="1" fill="#6e4131"/>
<rect x="6" y="18" width="1" height="1" fill="#75432e"/>
<rect x="7" y="18" width="1" height="1" fill="#73432d"/>
<rect x="8" y="18" width="1" height="1" fill="#76442d"/>
<rect x="9" y="18" width="1" height="1" fill="#76442c"/>
<rect x="10" y="18" width="1" height="1" fill="#77442d"/>
<rect x="11" y="18" width="1" height="1" fill="#78442c"/>
<rect x="12" y="18" width="1" height="1" fill="#664334"/>
<rect x="13" y="18" width="1" height="1" fill="#46252f"/>
<rect x="14" y="18" width="1" height="1" fill="#4c282c"/>
<rect x="15" y="18" width="1" height="1" fill="#174181"/>
<rect x="0" y="19" width="1" height="1" fill="#020103"/>
<rect x="1" y="19" width="1" height="1" fill="#e29b74"/>
<rect x="2" y="19" width="1" height="1" fill="#e2a27a"/>
<rect x="3" y="19" width="1" height="1" fill="#171016"/>
<rect x="4" y="19" width="1" height="1" fill="#96a1a1"/>
<rect x="5" y="19" width="1" height="1" fill="#784535"/>
<rect x="6" y="19" width="1" height="1" fill="#552a26"/>
<rect x="7" y="19" width="1" height="1" fill="#50261c"/>
<rect x="8" y="19" width="1" height="1" fill="#73422d"/>
<rect x="9" y="19" width="1" height="1" fill="#77432e"/>
<rect x="10" y="19" width="1" height="1" fill="#592625"/>
<rect x="11" y="19" width="1" height="1" fill="#6c3e31"/>
<rect x="12" y="19" width="1" height="1" fill="#472822"/>
<rect x="13" y="19" width="1" height="1" fill="#4f2728"/>
<rect x="14" y="19" width="1" height="1" fill="#462427"/>
<rect x="15" y="19" width="1" height="1" fill="#123371"/>
<rect x="21" y="19" width="1" height="1" fill="#77777a"/>
<rect x="0" y="20" width="1" height="1" fill="#060008"/>
<rect x="1" y="20" width="1" height="1" fill="#433f63"/>
<rect x="2" y="20" width="1" height="1" fill="#576476"/>
<rect x="3" y="20" width="1" height="1" fill="#f1f7f0"/>
<rect x="4" y="20" width="1" height="1" fill="#3c3b40"/>
<rect x="5" y="20" width="1" height="1" fill="#552e24"/>
<rect x="6" y="20" width="1" height="1" fill="#704228"/>
<rect x="7" y="20" width="1" height="1" fill="#764635"/>
<rect x="8" y="20" width="1" height="1" fill="#76412e"/>
<rect x="9" y="20" width="1" height="1" fill="#683c2f"/>
<rect x="10" y="20" width="1" height="1" fill="#946646"/>
<rect x="11" y="20" width="1" height="1" fill="#6e3d28"/>
<rect x="12" y="20" width="1" height="1" fill="#281516"/>
<rect x="13" y="20" width="1" height="1" fill="#52282c"/>
<rect x="14" y="20" width="1" height="1" fill="#4c232a"/>
<rect x="15" y="20" width="1" height="1" fill="#122a65"/>
<rect x="16" y="20" width="1" height="1" fill="#8e929b"/>
<rect x="0" y="21" width="1" height="1" fill="#44454b"/>
<rect x="1" y="21" width="1" height="1" fill="#cacece"/>
<rect x="2" y="21" width="1" height="1" fill="#454552"/>
<rect x="3" y="21" width="1" height="1" fill="#f0f3ec"/>
<rect x="4" y="21" width="1" height="1" fill="#b7bec0"/>
<rect x="5" y="21" width="1" height="1" fill="#371f21"/>
<rect x="6" y="21" width="1" height="1" fill="#391f1f"/>
<rect x="7" y="21" width="1" height="1" fill="#482924"/>
<rect x="8" y="21" width="1" height="1" fill="#472826"/>
<rect x="9" y="21" width="1" height="1" fill="#341d1e"/>
<rect x="10" y="21" width="1" height="1" fill="#331a19"/>
<rect x="11" y="21" width="1" height="1" fill="#442b27"/>
<rect x="12" y="21" width="1" height="1" fill="#401e23"/>
<rect x="13" y="21" width="1" height="1" fill="#532528"/>
<rect x="14" y="21" width="1" height="1" fill="#522628"/>
<rect x="15" y="21" width="1" height="1" fill="#0c2a68"/>
<rect x="16" y="21" width="1" height="1" fill="#151427"/>
<rect x="22" y="21" width="1" height="1" fill="#2c2b2f"/>
<rect x="0" y="22" width="1" height="1" fill="#38393c"/>
<rect x="1" y="22" width="1" height="1" fill="#626371"/>
<rect x="2" y="22" width="1" height="1" fill="#e6e6de"/>
<rect x="3" y="22" width="1" height="1" fill="#edf0e7"/>
<rect x="4" y="22" width="1" height="1" fill="#a2a5a9"/>
<rect x="5" y="22" width="1" height="1" fill="#634d32"/>
<rect x="6" y="22" width="1" height="1" fill="#260d11"/>
<rect x="7" y="22" width="1" height="1" fill="#4b201f"/>
<rect x="8" y="22" width="1" height="1" fill="#65342a"/>
<rect x="9" y="22" width="1" height="1" fill="#706743"/>
<rect x="10" y="22" width="1" height="1" fill="#351b17"/>
<rect x="11" y="22" width="1" height="1" fill="#461d2d"/>
<rect x="12" y="22" width="1" height="1" fill="#663a32"/>
<rect x="13" y="22" width="1" height="1" fill="#56262f"/>
<rect x="14" y="22" width="1" height="1" fill="#552629"/>
<rect x="15" y="22" width="1" height="1" fill="#0f2659"/>
<rect x="16" y="22" width="1" height="1" fill="#091d4e"/>
<rect x="17" y="22" width="1" height="1" fill="#8a8e93"/>
<rect x="0" y="23" width="1" height="1" fill="#49484d"/>
<rect x="1" y="23" width="1" height="1" fill="#cbcfca"/>
<rect x="2" y="23" width="1" height="1" fill="#e6ebe4"/>
<rect x="3" y="23" width="1" height="1" fill="#dee1de"/>
<rect x="4" y="23" width="1" height="1" fill="#432b2f"/>
<rect x="5" y="23" width="1" height="1" fill="#372120"/>
<rect x="6" y="23" width="1" height="1" fill="#4c292d"/>
<rect x="7" y="23" width="1" height="1" fill="#7b442f"/>
<rect x="8" y="23" width="1" height="1" fill="#71402a"/>
<rect x="9" y="23" width="1" height="1" fill="#2c1215"/>
<rect x="10" y="23" width="1" height="1" fill="#4f2a30"/>
<rect x="11" y="23" width="1" height="1" fill="#6e3f31"/>
<rect x="12" y="23" width="1" height="1" fill="#4b2f27"/>
<rect x="13" y="23" width="1" height="1" fill="#7e5236"/>
<rect x="14" y="23" width="1" height="1" fill="#77442f"/>
<rect x="15" y="23" width="1" height="1" fill="#090920"/>
<rect x="16" y="23" width="1" height="1" fill="#062158"/>
<rect x="17" y="23" width="1" height="1" fill="#2a1c29"/>
<rect x="18" y="23" width="1" height="1" fill="#a1a2a4"/>
<rect x="0" y="24" width="1" height="1" fill="#1e1e21"/>
<rect x="1" y="24" width="1" height="1" fill="#d6d8d8"/>
<rect x="2" y="24" width="1" height="1" fill="#ccd0d1"/>
<rect x="3" y="24" width="1" height="1" fill="#afafb1"/>
<rect x="4" y="24" width="1" height="1" fill="#1e0a10"/>
<rect x="5" y="24" width="1" height="1" fill="#402720"/>
<rect x="6" y="24" width="1" height="1" fill="#1d0c0c"/>
<rect x="7" y="24" width="1" height="1" fill="#87533a"/>
<rect x="8" y="24" width="1" height="1" fill="#85543a"/>
<rect x="9" y="24" width="1" height="1" fill="#54342d"/>
<rect x="10" y="24" width="1" height="1" fill="#291015"/>
<rect x="11" y="24" width="1" height="1" fill="#300d0f"/>
<rect x="12" y="24" width="1" height="1" fill="#4f302b"/>
<rect x="13" y="24" width="1" height="1" fill="#593a2f"/>
<rect x="14" y="24" width="1" height="1" fill="#855c39"/>
<rect x="15" y="24" width="1" height="1" fill="#1c1319"/>
<rect x="16" y="24" width="1" height="1" fill="#1b0c19"/>
<rect x="17" y="24" width="1" height="1" fill="#3c202d"/>
<rect x="18" y="24" width="1" height="1" fill="#595a61"/>
<rect x="1" y="25" width="1" height="1" fill="#9a9b9e"/>
<rect x="2" y="25" width="1" height="1" fill="#94989b"/>
<rect x="3" y="25" width="1" height="1" fill="#8c9091"/>
<rect x="4" y="25" width="1" height="1" fill="#482923"/>
<rect x="5" y="25" width="1" height="1" fill="#522a27"/>
<rect x="6" y="25" width="1" height="1" fill="#784232"/>
<rect x="7" y="25" width="1" height="1" fill="#76432e"/>
<rect x="8" y="25" width="1" height="1" fill="#7b4430"/>
<rect x="9" y="25" width="1" height="1" fill="#42201e"/>
<rect x="10" y="25" width="1" height="1" fill="#794834"/>
<rect x="11" y="25" width="1" height="1" fill="#230a10"/>
<rect x="12" y="25" width="1" height="1" fill="#4d302c"/>
<rect x="13" y="25" width="1" height="1" fill="#734237"/>
<rect x="14" y="25" width="1" height="1" fill="#522829"/>
<rect x="15" y="25" width="1" height="1" fill="#19090d"/>
<rect x="16" y="25" width="1" height="1" fill="#402029"/>
<rect x="17" y="25" width="1" height="1" fill="#0e2557"/>
<rect x="18" y="25" width="1" height="1" fill="#020216"/>
<rect x="19" y="25" width="1" height="1" fill="#969ca2"/>
<rect x="2" y="26" width="1" height="1" fill="#080910"/>
<rect x="3" y="26" width="1" height="1" fill="#0b0b0f"/>
<rect x="4" y="26" width="1" height="1" fill="#401f20"/>
<rect x="5" y="26" width="1" height="1" fill="#7b4735"/>
<rect x="6" y="26" width="3" height="1" fill="#774633"/>
<rect x="9" y="26" width="1" height="1" fill="#784734"/>
<rect x="10" y="26" width="1" height="1" fill="#5f3028"/>
<rect x="11" y="26" width="1" height="1" fill="#200b0f"/>
<rect x="12" y="26" width="1" height="1" fill="#503229"/>
<rect x="13" y="26" width="1" height="1" fill="#734234"/>
<rect x="14" y="26" width="1" height="1" fill="#5c2e29"/>
<rect x="15" y="26" width="1" height="1" fill="#200c1a"/>
<rect x="16" y="26" width="1" height="1" fill="#082056"/>
<rect x="17" y="26" width="1" height="1" fill="#0d2862"/>
<rect x="18" y="26" width="1" height="1" fill="#02031a"/>
<rect x="19" y="26" width="1" height="1" fill="#000005"/>
<rect x="20" y="26" width="1" height="1" fill="#a2a4a8"/>
<rect x="21" y="26" width="1" height="1" fill="#9c9fa3"/>
<rect x="22" y="26" width="1" height="1" fill="#a0a4a8"/>
<rect x="4" y="27" width="1" height="1" fill="#2b1b26"/>
<rect x="5" y="27" width="1" height="1" fill="#260d14"/>
<rect x="6" y="27" width="1" height="1" fill="#210c14"/>
<rect x="7" y="27" width="1" height="1" fill="#1c0c12"/>
<rect x="8" y="27" width="1" height="1" fill="#1d0b11"/>
<rect x="9" y="27" width="1" height="1" fill="#200b12"/>
<rect x="10" y="27" width="1" height="1" fill="#200b0f"/>
<rect x="11" y="27" width="1" height="1" fill="#54312c"/>
<rect x="12" y="27" width="1" height="1" fill="#26111a"/>
<rect x="13" y="27" width="1" height="1" fill="#3d1a22"/>
<rect x="14" y="27" width="1" height="1" fill="#59302c"/>
<rect x="15" y="27" width="1" height="1" fill="#07153b"/>
<rect x="16" y="27" width="1" height="1" fill="#113e8e"/>
<rect x="17" y="27" width="1" height="1" fill="#0e2862"/>
<rect x="18" y="27" width="1" height="1" fill="#677288"/>
<rect x="20" y="27" width="1" height="1" fill="#97979a"/>
<rect x="21" y="27" width="1" height="1" fill="#292a2f"/>
<rect x="22" y="27" width="1" height="1" fill="#5d5d65"/>
<rect x="23" y="27" width="1" height="1" fill="#121118"/>
<rect x="5" y="28" width="1" height="1" fill="#060115"/>
<rect x="6" y="28" width="1" height="1" fill="#0b030f"/>
<rect x="7" y="28" width="1" height="1" fill="#351a20"/>
<rect x="8" y="28" width="1" height="1" fill="#391b23"/>
<rect x="9" y="28" width="1" height="1" fill="#391c24"/>
<rect x="10" y="28" width="1" height="1" fill="#391b25"/>
<rect x="11" y="28" width="1" height="1" fill="#361a25"/>
<rect x="12" y="28" width="1" height="1" fill="#321c20"/>
<rect x="13" y="28" width="1" height="1" fill="#04020f"/>
<rect x="14" y="28" width="1" height="1" fill="#061338"/>
<rect x="15" y="28" width="1" height="1" fill="#185aa7"/>
<rect x="16" y="28" width="1" height="1" fill="#1859a8"/>
<rect x="17" y="28" width="1" height="1" fill="#112351"/>
<rect x="18" y="28" width="1" height="1" fill="#536585"/>
<rect x="5" y="29" width="1" height="1" fill="#1b3b78"/>
<rect x="6" y="29" width="1" height="1" fill="#113472"/>
<rect x="7" y="29" width="1" height="1" fill="#103574"/>
<rect x="8" y="29" width="1" height="1" fill="#103371"/>
<rect x="9" y="29" width="1" height="1" fill="#123174"/>
<rect x="10" y="29" width="1" height="1" fill="#113272"/>
<rect x="11" y="29" width="1" height="1" fill="#113472"/>
<rect x="12" y="29" width="1" height="1" fill="#113375"/>
<rect x="13" y="29" width="1" height="1" fill="#20539f"/>
<rect x="14" y="29" width="1" height="1" fill="#1855a4"/>
<rect x="15" y="29" width="1" height="1" fill="#1657a6"/>
<rect x="16" y="29" width="1" height="1" fill="#154fa0"/>
<rect x="17" y="29" width="1" height="1" fill="#2d4268"/>
<rect x="18" y="29" width="1" height="1" fill="#11306f"/>
<rect x="5" y="30" width="1" height="1" fill="#070b28"/>
<rect x="6" y="30" width="1" height="1" fill="#0b2058"/>
<rect x="7" y="30" width="1" height="1" fill="#070e35"/>
<rect x="8" y="30" width="1" height="1" fill="#03072f"/>
<rect x="9" y="30" width="2" height="1" fill="#03082f"/>
<rect x="11" y="30" width="1" height="1" fill="#03092f"/>
<rect x="12" y="30" width="1" height="1" fill="#040a35"/>
<rect x="13" y="30" width="1" height="1" fill="#050b37"/>
<rect x="14" y="30" width="1" height="1" fill="#071749"/>
<rect x="15" y="30" width="1" height="1" fill="#06245c"/>
<rect x="16" y="30" width="1" height="1" fill="#0e2b6a"/>
<rect x="17" y="30" width="1" height="1" fill="#112f72"/>
<rect x="18" y="30" width="1" height="1" fill="#122f71"/>
<rect x="5" y="31" width="1" height="1" fill="#02000e"/>
<rect x="6" y="31" width="1" height="1" fill="#9bb0cc"/>
<rect x="7" y="31" width="1" height="1" fill="#1c3258"/>
<rect x="8" y="31" width="1" height="1" fill="#193257"/>
<rect x="9" y="31" width="1" height="1" fill="#193259"/>
<rect x="10" y="31" width="1" height="1" fill="#1b3359"/>
<rect x="11" y="31" width="1" height="1" fill="#1d355a"/>
<rect x="12" y="31" width="1" height="1" fill="#1e365b"/>
<rect x="13" y="31" width="1" height="1" fill="#20375d"/>
<rect x="14" y="31" width="1" height="1" fill="#233c60"/>
<rect x="15" y="31" width="1" height="1" fill="#90a3ba"/>
<rect x="16" y="31" width="1" height="1" fill="#7f8a95"/>
<rect x="17" y="31" width="1" height="1" fill="#000529"/>
<rect x="18" y="31" width="1" height="1" fill="#151f53"/>
<rect x="5" y="32" width="1" height="1" fill="#000012"/>
<rect x="6" y="32" width="1" height="1" fill="#1c3053"/>
<rect x="7" y="32" width="1" height="1" fill="#030210"/>
<rect x="8" y="32" width="1" height="1" fill="#00010f"/>
<rect x="9" y="32" width="2" height="1" fill="#000218"/>
<rect x="11" y="32" width="1" height="1" fill="#000115"/>
<rect x="12" y="32" width="1" height="1" fill="#000212"/>
<rect x="13" y="32" width="1" height="1" fill="#000314"/>
<rect x="14" y="32" width="1" height="1" fill="#091335"/>
<rect x="15" y="32" width="1" height="1" fill="#1e3760"/>
<rect x="16" y="32" width="1" height="1" fill="#a4b4c8"/>
<rect x="17" y="32" width="1" height="1" fill="#385578"/>
<rect x="18" y="32" width="1" height="1" fill="#383d4b"/>
<rect x="6" y="33" width="1" height="1" fill="#18273e"/>
<rect x="7" y="33" width="1" height="1" fill="#1b2139"/>
<rect x="8" y="33" width="1" height="1" fill="#070f28"/>
<rect x="9" y="33" width="1" height="1" fill="#111b36"/>
<rect x="10" y="33" width="1" height="1" fill="#1b2d44"/>
<rect x="11" y="33" width="1" height="1" fill="#0b172c"/>
<rect x="12" y="33" width="1" height="1" fill="#0b1429"/>
<rect x="13" y="33" width="1" height="1" fill="#0b1428"/>
<rect x="14" y="33" width="1" height="1" fill="#0a162d"/>
<rect x="15" y="33" width="1" height="1" fill="#172940"/>
<rect x="16" y="33" width="1" height="1" fill="#050c1b"/>
<rect x="17" y="33" width="1" height="1" fill="#010212"/>
<rect x="18" y="33" width="1" height="1" fill="#090c24"/>
<rect x="5" y="34" width="1" height="1" fill="#9e9e9e"/>
<rect x="6" y="34" width="1" height="1" fill="#2d4154"/>
<rect x="7" y="34" width="1" height="1" fill="#2d445a"/>
<rect x="8" y="34" width="1" height="1" fill="#081b34"/>
<rect x="9" y="34" width="1" height="1" fill="#0c1933"/>
<rect x="10" y="34" width="1" height="1" fill="#304256"/>
<rect x="11" y="34" width="1" height="1" fill="#324a5c"/>
<rect x="12" y="34" width="1" height="1" fill="#334e5f"/>
<rect x="13" y="34" width="1" height="1" fill="#344d5f"/>
<rect x="14" y="34" width="1" height="1" fill="#1f3149"/>
<rect x="15" y="34" width="1" height="1" fill="#2f4b5d"/>
<rect x="16" y="34" width="1" height="1" fill="#32455b"/>
<rect x="17" y="34" width="1" height="1" fill="#253f53"/>
<rect x="18" y="34" width="1" height="1" fill="#65656c"/>
<rect x="5" y="35" width="1" height="1" fill="#9c9c9e"/>
<rect x="6" y="35" width="1" height="1" fill="#1a2b41"/>
<rect x="7" y="35" width="1" height="1" fill="#2c485d"/>
<rect x="8" y="35" width="1" height="1" fill="#22384f"/>
<rect x="9" y="35" width="1" height="1" fill="#0a152b"/>
<rect x="10" y="35" width="1" height="1" fill="#2e4456"/>
<rect x="11" y="35" width="1" height="1" fill="#32485b"/>
<rect x="12" y="35" width="1" height="1" fill="#354e62"/>
<rect x="13" y="35" width="1" height="1" fill="#354f64"/>
<rect x="14" y="35" width="1" height="1" fill="#324960"/>
<rect x="15" y="35" width="1" height="1" fill="#31475c"/>
<rect x="16" y="35" width="1" height="1" fill="#33495e"/>
<rect x="17" y="35" width="1" height="1" fill="#1c314f"/>
<rect x="18" y="35" width="1" height="1" fill="#222e43"/>
<rect x="5" y="36" width="1" height="1" fill="#000002"/>
<rect x="6" y="36" width="1" height="1" fill="#14233d"/>
<rect x="7" y="36" width="1" height="1" fill="#10203a"/>
<rect x="8" y="36" width="1" height="1" fill="#17273c"/>
<rect x="9" y="36" width="1" height="1" fill="#172439"/>
<rect x="10" y="36" width="1" height="1" fill="#203a4c"/>
<rect x="11" y="36" width="1" height="1" fill="#0d1c33"/>
<rect x="12" y="36" width="1" height="1" fill="#2a4156"/>
<rect x="13" y="36" width="1" height="1" fill="#274358"/>
<rect x="14" y="36" width="1" height="1" fill="#182640"/>
<rect x="15" y="36" width="1" height="1" fill="#2f485e"/>
<rect x="16" y="36" width="1" height="1" fill="#334c62"/>
<rect x="17" y="36" width="1" height="1" fill="#334960"/>
<rect x="18" y="36" width="1" height="1" fill="#2a4559"/>
<rect x="19" y="36" width="1" height="1" fill="#8a888d"/>
<rect x="5" y="37" width="1" height="1" fill="#050919"/>
<rect x="6" y="37" width="1" height="1" fill="#27384f"/>
<rect x="7" y="37" width="1" height="1" fill="#081429"/>
<rect x="8" y="37" width="1" height="1" fill="#0c1227"/>
<rect x="9" y="37" width="1" height="1" fill="#121f32"/>
<rect x="10" y="37" width="1" height="1" fill="#040a22"/>
<rect x="11" y="37" width="1" height="1" fill="#172c44"/>
<rect x="12" y="37" width="1" height="1" fill="#1a2d44"/>
<rect x="13" y="37" width="1" height="1" fill="#2a3c51"/>
<rect x="14" y="37" width="1" height="1" fill="#2c4156"/>
<rect x="15" y="37" width="1" height="1" fill="#304a5e"/>
<rect x="16" y="37" width="1" height="1" fill="#314d60"/>
<rect x="17" y="37" width="1" height="1" fill="#2d4358"/>
<rect x="18" y="37" width="1" height="1" fill="#0c1b33"/>
<rect x="19" y="37" width="1" height="1" fill="#1d2941"/>
<rect x="5" y="38" width="1" height="1" fill="#121d36"/>
<rect x="6" y="38" width="1" height="1" fill="#112339"/>
<rect x="7" y="38" width="1" height="1" fill="#24384b"/>
<rect x="8" y="38" width="1" height="1" fill="#25384b"/>
<rect x="9" y="38" width="1" height="1" fill="#00031f"/>
<rect x="10" y="38" width="1" height="1" fill="#010422"/>
<rect x="11" y="38" width="1" height="1" fill="#010217"/>
<rect x="12" y="38" width="1" height="1" fill="#02051b"/>
<rect x="13" y="38" width="1" height="1" fill="#141b34"/>
<rect x="14" y="38" width="1" height="1" fill="#1e2d45"/>
<rect x="15" y="38" width="1" height="1" fill="#2b445a"/>
<rect x="16" y="38" width="1" height="1" fill="#2f455a"/>
<rect x="17" y="38" width="1" height="1" fill="#2e4557"/>
<rect x="18" y="38" width="1" height="1" fill="#344a60"/>
<rect x="19" y="38" width="1" height="1" fill="#354d63"/>
<rect x="5" y="39" width="1" height="1" fill="#11243a"/>
<rect x="6" y="39" width="1" height="1" fill="#12243a"/>
<rect x="7" y="39" width="1" height="1" fill="#12233a"/>
<rect x="8" y="39" width="1" height="1" fill="#14243b"/>
<rect x="9" y="39" width="1" height="1" fill="#13233c"/>
<rect x="10" y="39" width="1" height="1" fill="#0b142c"/>
<rect x="12" y="39" width="1" height="1" fill="#98989c"/>
<rect x="13" y="39" width="1" height="1" fill="#142238"/>
<rect x="14" y="39" width="1" height="1" fill="#14263a"/>
<rect x="15" y="39" width="1" height="1" fill="#25394e"/>
<rect x="16" y="39" width="1" height="1" fill="#2e4556"/>
<rect x="17" y="39" width="1" height="1" fill="#2f4658"/>
<rect x="18" y="39" width="1" height="1" fill="#2e4557"/>
<rect x="19" y="39" width="1" height="1" fill="#0a1b38"/>
<rect x="20" y="39" width="1" height="1" fill="#142030"/>
<rect x="4" y="40" width="1" height="1" fill="#58585f"/>
<rect x="5" y="40" width="1" height="1" fill="#12243b"/>
<rect x="6" y="40" width="3" height="1" fill="#12243a"/>
<rect x="9" y="40" width="1" height="1" fill="#132239"/>
<rect x="10" y="40" width="1" height="1" fill="#010514"/>
<rect x="13" y="40" width="1" height="1" fill="#2d2c34"/>
<rect x="14" y="40" width="1" height="1" fill="#12263b"/>
<rect x="15" y="40" width="1" height="1" fill="#122438"/>
<rect x="16" y="40" width="1" height="1" fill="#2f4457"/>
<rect x="17" y="40" width="1" height="1" fill="#2f4658"/>
<rect x="18" y="40" width="1" height="1" fill="#2f4558"/>
<rect x="19" y="40" width="1" height="1" fill="#293f56"/>
<rect x="20" y="40" width="1" height="1" fill="#2d485b"/>
<rect x="4" y="41" width="1" height="1" fill="#00010f"/>
<rect x="5" y="41" width="1" height="1" fill="#122439"/>
<rect x="6" y="41" width="1" height="1" fill="#12243a"/>
<rect x="7" y="41" width="1" height="1" fill="#10253a"/>
<rect x="8" y="41" width="1" height="1" fill="#12233a"/>
<rect x="9" y="41" width="1" height="1" fill="#15243e"/>
<rect x="14" y="41" width="1" height="1" fill="#010313"/>
<rect x="15" y="41" width="1" height="1" fill="#17283e"/>
<rect x="16" y="41" width="1" height="1" fill="#15253c"/>
<rect x="17" y="41" width="1" height="1" fill="#2f4658"/>
<rect x="18" y="41" width="2" height="1" fill="#2d465a"/>
<rect x="20" y="41" width="1" height="1" fill="#1a2c44"/>
<rect x="21" y="41" width="1" height="1" fill="#161d2b"/>
<rect x="4" y="42" width="1" height="1" fill="#0c1324"/>
<rect x="5" y="42" width="1" height="1" fill="#12243b"/>
<rect x="6" y="42" width="1" height="1" fill="#12243a"/>
<rect x="7" y="42" width="1" height="1" fill="#12233a"/>
<rect x="8" y="42" width="1" height="1" fill="#132239"/>
<rect x="9" y="42" width="1" height="1" fill="#010619"/>
<rect x="15" y="42" width="1" height="1" fill="#070c1c"/>
<rect x="16" y="42" width="1" height="1" fill="#142638"/>
<rect x="17" y="42" width="1" height="1" fill="#23374d"/>
<rect x="18" y="42" width="2" height="1" fill="#2d465a"/>
<rect x="20" y="42" width="1" height="1" fill="#31475f"/>
<rect x="21" y="42" width="1" height="1" fill="#304b60"/>
<rect x="4" y="43" width="1" height="1" fill="#162137"/>
<rect x="5" y="43" width="2" height="1" fill="#12243a"/>
<rect x="7" y="43" width="1" height="1" fill="#13233a"/>
<rect x="8" y="43" width="1" height="1" fill="#14243a"/>
<rect x="9" y="43" width="1" height="1" fill="#5a5b62"/>
<rect x="16" y="43" width="1" height="1" fill="#141a33"/>
<rect x="17" y="43" width="1" height="1" fill="#14243b"/>
<rect x="18" y="43" width="1" height="1" fill="#2b4156"/>
<rect x="19" y="43" width="1" height="1" fill="#2d465a"/>
<rect x="20" y="43" width="1" height="1" fill="#2e475b"/>
<rect x="21" y="43" width="1" height="1" fill="#2a3e54"/>
<rect x="22" y="43" width="1" height="1" fill="#171922"/>
<rect x="4" y="44" width="1" height="1" fill="#274052"/>
<rect x="5" y="44" width="1" height="1" fill="#1b3043"/>
<rect x="6" y="44" width="1" height="1" fill="#112237"/>
<rect x="7" y="44" width="1" height="1" fill="#10243a"/>
<rect x="8" y="44" width="1" height="1" fill="#0b0e24"/>
<rect x="16" y="44" width="1" height="1" fill="#4e4f4f"/>
<rect x="17" y="44" width="1" height="1" fill="#122438"/>
<rect x="18" y="44" width="1" height="1" fill="#14253c"/>
<rect x="19" y="44" width="1" height="1" fill="#2e475c"/>
<rect x="20" y="44" width="1" height="1" fill="#2c455a"/>
<rect x="21" y="44" width="1" height="1" fill="#1a2540"/>
<rect x="22" y="44" width="1" height="1" fill="#2f4255"/>
<rect x="3" y="45" width="1" height="1" fill="#020414"/>
<rect x="4" y="45" width="1" height="1" fill="#31435a"/>
<rect x="5" y="45" width="1" height="1" fill="#0d1c36"/>
<rect x="6" y="45" width="1" height="1" fill="#0c172e"/>
<rect x="7" y="45" width="1" height="1" fill="#0b192f"/>
<rect x="8" y="45" width="1" height="1" fill="#76777c"/>
<rect x="17" y="45" width="1" height="1" fill="#020514"/>
<rect x="18" y="45" width="1" height="1" fill="#13253b"/>
<rect x="19" y="45" width="1" height="1" fill="#12243a"/>
<rect x="20" y="45" width="1" height="1" fill="#2f455a"/>
<rect x="21" y="45" width="1" height="1" fill="#213749"/>
<rect x="22" y="45" width="1" height="1" fill="#2e475b"/>
<rect x="23" y="45" width="1" height="1" fill="#1e2129"/>
<rect x="3" y="46" width="1" height="1" fill="#30475a"/>
<rect x="4" y="46" width="1" height="1" fill="#22364a"/>
<rect x="5" y="46" width="1" height="1" fill="#0c1932"/>
<rect x="6" y="46" width="1" height="1" fill="#132439"/>
<rect x="7" y="46" width="1" height="1" fill="#1b2942"/>
<rect x="18" y="46" width="1" height="1" fill="#11223e"/>
<rect x="19" y="46" width="1" height="1" fill="#192944"/>
<rect x="20" y="46" width="1" height="1" fill="#14243b"/>
<rect x="21" y="46" width="1" height="1" fill="#2b3f54"/>
<rect x="22" y="46" width="1" height="1" fill="#0a1d32"/>
<rect x="23" y="46" width="1" height="1" fill="#060b16"/>
<rect x="2" y="47" width="1" height="1" fill="#131726"/>
<rect x="3" y="47" width="1" height="1" fill="#304559"/>
<rect x="4" y="47" width="1" height="1" fill="#2d4656"/>
<rect x="5" y="47" width="1" height="1" fill="#24364b"/>
<rect x="6" y="47" width="1" height="1" fill="#132339"/>
<rect x="7" y="47" width="1" height="1" fill="#03060e"/>
<rect x="18" y="47" width="1" height="1" fill="#050b28"/>
<rect x="19" y="47" width="1" height="1" fill="#324a5d"/>
<rect x="20" y="47" width="1" height="1" fill="#2e465c"/>
<rect x="21" y="47" width="1" height="1" fill="#132840"/>
<rect x="22" y="47" width="1" height="1" fill="#1e2f42"/>
<rect x="23" y="47" width="1" height="1" fill="#030510"/>
<rect x="1" y="48" width="1" height="1" fill="#6d6b6e"/>
<rect x="2" y="48" width="1" height="1" fill="#2f475c"/>
<rect x="3" y="48" width="1" height="1" fill="#2f4658"/>
<rect x="4" y="48" width="1" height="1" fill="#2e4658"/>
<rect x="5" y="48" width="1" height="1" fill="#15263a"/>
<rect x="6" y="48" width="1" height="1" fill="#080e22"/>
<rect x="18" y="48" width="1" height="1" fill="#121f32"/>
<rect x="19" y="48" width="1" height="1" fill="#263b52"/>
<rect x="20" y="48" width="1" height="1" fill="#2d455a"/>
<rect x="21" y="48" width="1" height="1" fill="#334b61"/>
<rect x="22" y="48" width="1" height="1" fill="#24384d"/>
<rect x="23" y="48" width="1" height="1" fill="#59585e"/>
<rect x="1" y="49" width="1" height="1" fill="#000107"/>
<rect x="2" y="49" width="1" height="1" fill="#324659"/>
<rect x="3" y="49" width="1" height="1" fill="#304759"/>
<rect x="4" y="49" width="1" height="1" fill="#2f4457"/>
<rect x="5" y="49" width="1" height="1" fill="#0d1a2f"/>
<rect x="6" y="49" width="1" height="1" fill="#2c2d37"/>
<rect x="17" y="49" width="1" height="1" fill="#49484e"/>
<rect x="18" y="49" width="1" height="1" fill="#253a4b"/>
<rect x="19" y="49" width="1" height="1" fill="#324959"/>
<rect x="20" y="49" width="1" height="1" fill="#30495c"/>
<rect x="21" y="49" width="1" height="1" fill="#23364e"/>
<rect x="22" y="49" width="1" height="1" fill="#1f324b"/>
<rect x="1" y="50" width="1" height="1" fill="#0e1c32"/>
<rect x="2" y="50" width="1" height="1" fill="#2f495b"/>
<rect x="3" y="50" width="1" height="1" fill="#2f455a"/>
<rect x="4" y="50" width="1" height="1" fill="#16283e"/>
<rect x="5" y="50" width="1" height="1" fill="#0d172f"/>
<rect x="17" y="50" width="1" height="1" fill="#030510"/>
<rect x="18" y="50" width="1" height="1" fill="#324c5d"/>
<rect x="19" y="50" width="1" height="1" fill="#32485b"/>
<rect x="20" y="50" width="1" height="1" fill="#31475a"/>
<rect x="21" y="50" width="1" height="1" fill="#0b1733"/>
<rect x="22" y="50" width="1" height="1" fill="#1c3047"/>
<rect x="1" y="51" width="1" height="1" fill="#17283d"/>
<rect x="2" y="51" width="1" height="1" fill="#162a41"/>
<rect x="3" y="51" width="1" height="1" fill="#16263d"/>
<rect x="4" y="51" width="1" height="1" fill="#162539"/>
<rect x="5" y="51" width="1" height="1" fill="#030409"/>
<rect x="17" y="51" width="1" height="1" fill="#1a2539"/>
<rect x="18" y="51" width="1" height="1" fill="#344b5d"/>
<rect x="19" y="51" width="1" height="1" fill="#32485d"/>
<rect x="20" y="51" width="1" height="1" fill="#1a2b3f"/>
<rect x="21" y="51" width="1" height="1" fill="#14243a"/>
<rect x="22" y="51" width="1" height="1" fill="#101832"/>
<rect x="0" y="52" width="1" height="1" fill="#5b5d65"/>
<rect x="1" y="52" width="1" height="1" fill="#16283c"/>
<rect x="2" y="52" width="1" height="1" fill="#23394b"/>
<rect x="3" y="52" width="1" height="1" fill="#192d42"/>
<rect x="4" y="52" width="1" height="1" fill="#0c152a"/>
<rect x="17" y="52" width="1" height="1" fill="#15283a"/>
<rect x="18" y="52" width="1" height="1" fill="#293f54"/>
<rect x="19" y="52" width="1" height="1" fill="#203148"/>
<rect x="20" y="52" width="1" height="1" fill="#1a2b40"/>
<rect x="21" y="52" width="1" height="1" fill="#1e3243"/>
<rect x="22" y="52" width="1" height="1" fill="#02030c"/>
<rect x="0" y="53" width="1" height="1" fill="#0d172b"/>
<rect x="1" y="53" width="1" height="1" fill="#2d4255"/>
<rect x="2" y="53" width="1" height="1" fill="#122337"/>
<rect x="3" y="53" width="1" height="1" fill="#16253c"/>
<rect x="4" y="53" width="1" height="1" fill="#040919"/>
<rect x="17" y="53" width="1" height="1" fill="#142739"/>
<rect x="18" y="53" width="1" height="1" fill="#1a2b42"/>
<rect x="19" y="53" width="1" height="1" fill="#273c51"/>
<rect x="20" y="53" width="1" height="1" fill="#1c2e42"/>
<rect x="21" y="53" width="1" height="1" fill="#1e3345"/>
<rect x="22" y="53" width="1" height="1" fill="#797780"/>
<rect x="0" y="54" width="1" height="1" fill="#132135"/>
<rect x="1" y="54" width="1" height="1" fill="#324c5e"/>
<rect x="2" y="54" width="1" height="1" fill="#344b60"/>
<rect x="3" y="54" width="1" height="1" fill="#121e31"/>
<rect x="17" y="54" width="1" height="1" fill="#17263b"/>
<rect x="18" y="54" width="1" height="1" fill="#19293d"/>
<rect x="19" y="54" width="1" height="1" fill="#334d5e"/>
<rect x="20" y="54" width="1" height="1" fill="#101e33"/>
<rect x="21" y="54" width="1" height="1" fill="#213347"/>
<rect x="0" y="55" width="1" height="1" fill="#0f1a2d"/>
<rect x="1" y="55" width="1" height="1" fill="#0c142a"/>
<rect x="2" y="55" width="1" height="1" fill="#060b25"/>
<rect x="3" y="55" width="1" height="1" fill="#030e28"/>
<rect x="4" y="55" width="1" height="1" fill="#939297"/>
<rect x="17" y="55" width="1" height="1" fill="#1a2538"/>
<rect x="18" y="55" width="1" height="1" fill="#223b4f"/>
<rect x="19" y="55" width="1" height="1" fill="#1a2f41"/>
<rect x="20" y="55" width="1" height="1" fill="#07142d"/>
<rect x="21" y="55" width="1" height="1" fill="#111d31"/>
<rect x="0" y="56" width="1" height="1" fill="#142039"/>
<rect x="1" y="56" width="1" height="1" fill="#2d4155"/>
<rect x="2" y="56" width="1" height="1" fill="#142637"/>
<rect x="3" y="56" width="1" height="1" fill="#0d0115"/>
<rect x="4" y="56" width="1" height="1" fill="#b4a4a9"/>
<rect x="17" y="56" width="1" height="1" fill="#2a3f50"/>
<rect x="18" y="56" width="1" height="1" fill="#2e4457"/>
<rect x="19" y="56" width="1" height="1" fill="#13233a"/>
<rect x="20" y="56" width="1" height="1" fill="#101b3b"/>
<rect x="21" y="56" width="1" height="1" fill="#142034"/>
<rect x="0" y="57" width="1" height="1" fill="#962930"/>
<rect x="1" y="57" width="1" height="1" fill="#85252f"/>
<rect x="2" y="57" width="1" height="1" fill="#7f242f"/>
<rect x="3" y="57" width="1" height="1" fill="#451628"/>
<rect x="4" y="57" width="1" height="1" fill="#55545b"/>
<rect x="16" y="57" width="1" height="1" fill="#515056"/>
<rect x="17" y="57" width="1" height="1" fill="#1a2e43"/>
<rect x="18" y="57" width="1" height="1" fill="#2e4459"/>
<rect x="19" y="57" width="1" height="1" fill="#0a152c"/>
<rect x="20" y="57" width="1" height="1" fill="#121e39"/>
<rect x="21" y="57" width="1" height="1" fill="#03091f"/>
<rect x="0" y="58" width="1" height="1" fill="#4e131c"/>
<rect x="1" y="58" width="1" height="1" fill="#7d2329"/>
<rect x="2" y="58" width="1" height="1" fill="#741f24"/>
<rect x="3" y="58" width="1" height="1" fill="#a2a9aa"/>
<rect x="4" y="58" width="1" height="1" fill="#9d9da0"/>
<rect x="16" y="58" width="1" height="1" fill="#000106"/>
<rect x="17" y="58" width="1" height="1" fill="#172c3f"/>
<rect x="18" y="58" width="1" height="1" fill="#13283f"/>
<rect x="19" y="58" width="1" height="1" fill="#233747"/>
<rect x="20" y="58" width="1" height="1" fill="#2c3f52"/>
<rect x="21" y="58" width="1" height="1" fill="#151b30"/>
<rect x="0" y="59" width="1" height="1" fill="#3f4347"/>
<rect x="1" y="59" width="1" height="1" fill="#3a424b"/>
<rect x="2" y="59" width="1" height="1" fill="#39434c"/>
<rect x="16" y="59" width="1" height="1" fill="#151b33"/>
<rect x="17" y="59" width="1" height="1" fill="#182b3c"/>
<rect x="18" y="59" width="1" height="1" fill="#2d4658"/>
<rect x="19" y="59" width="1" height="1" fill="#32475f"/>
<rect x="20" y="59" width="1" height="1" fill="#162839"/>
<rect x="21" y="59" width="1" height="1" fill="#03030b"/>
<rect x="16" y="60" width="1" height="1" fill="#00051c"/>
<rect x="17" y="60" width="1" height="1" fill="#1b2135"/>
<rect x="18" y="60" width="1" height="1" fill="#020210"/>
<rect x="19" y="60" width="1" height="1" fill="#541b32"/>
<rect x="20" y="60" width="1" height="1" fill="#702232"/>
<rect x="21" y="60" width="1" height="1" fill="#b1bec2"/>
<rect x="22" y="60" width="1" height="1" fill="#15141c"/>
<rect x="23" y="60" width="1" height="1" fill="#99999b"/>
<rect x="16" y="61" width="1" height="1" fill="#360e1f"/>
<rect x="17" y="61" width="1" height="1" fill="#65172d"/>
<rect x="18" y="61" width="1" height="1" fill="#63162e"/>
<rect x="19" y="61" width="1" height="1" fill="#a42922"/>
<rect x="20" y="61" width="1" height="1" fill="#ab2e26"/>
<rect x="21" y="61" width="1" height="1" fill="#aa3229"/>
<rect x="22" y="61" width="1" height="1" fill="#581a20"/>
<rect x="16" y="62" width="1" height="1" fill="#595a6e"/>
<rect x="17" y="62" width="1" height="1" fill="#4a192b"/>
<rect x="18" y="62" width="1" height="1" fill="#51192c"/>
<rect x="19" y="62" width="1" height="1" fill="#64212f"/>
<rect x="20" y="62" width="1" height="1" fill="#462932"/>
<rect x="21" y="62" width="1" height="1" fill="#482b31"/>
<rect x="22" y="62" width="1" height="1" fill="#442d2e"/>
<rect x="23" y="62" width="1" height="1" fill="#342f34"/>
<rect x="16" y="63" width="1" height="1" fill="#39383e"/>
<rect x="17" y="63" width="1" height="1" fill="#586168"/>
<rect x="18" y="63" width="1" height="1" fill="#5d656c"/>
<rect x="19" y="63" width="1" height="1" fill="#5f696f"/>
<rect x="20" y="63" width="1" height="1" fill="#2e3b43"/>
<rect x="21" y="63" width="1" height="1" fill="#060d16"/>
<rect x="22" y="63" width="1" height="1" fill="#070e1c"/>
<rect x="23" y="63" width="1" height="1" fill="#091122"/>
</svg>`
  },
  mage: {
    id: "mage",
    name: "Pixel Mage",
    price: 15,
    svg: `<svg viewBox="0 0 24 64" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
<rect x="9" y="0" width="1" height="1" fill="#130e30"/>
<rect x="10" y="0" width="1" height="1" fill="#523d87"/>
<rect x="11" y="0" width="1" height="1" fill="#110b29"/>
<rect x="7" y="1" width="1" height="1" fill="#7d7d83"/>
<rect x="8" y="1" width="1" height="1" fill="#3b296d"/>
<rect x="9" y="1" width="1" height="1" fill="#4b348b"/>
<rect x="10" y="1" width="1" height="1" fill="#352263"/>
<rect x="11" y="1" width="1" height="1" fill="#331f67"/>
<rect x="12" y="1" width="1" height="1" fill="#1c103c"/>
<rect x="6" y="2" width="1" height="1" fill="#10092a"/>
<rect x="7" y="2" width="1" height="1" fill="#4c3587"/>
<rect x="8" y="2" width="1" height="1" fill="#372466"/>
<rect x="9" y="2" width="1" height="1" fill="#211448"/>
<rect x="10" y="2" width="1" height="1" fill="#0e072f"/>
<rect x="11" y="2" width="1" height="1" fill="#362269"/>
<rect x="12" y="2" width="1" height="1" fill="#361f67"/>
<rect x="13" y="2" width="1" height="1" fill="#191724"/>
<rect x="5" y="3" width="1" height="1" fill="#747379"/>
<rect x="6" y="3" width="1" height="1" fill="#322164"/>
<rect x="7" y="3" width="1" height="1" fill="#1c1145"/>
<rect x="8" y="3" width="1" height="1" fill="#0f092a"/>
<rect x="9" y="3" width="1" height="1" fill="#0d0824"/>
<rect x="10" y="3" width="1" height="1" fill="#201449"/>
<rect x="11" y="3" width="1" height="1" fill="#32215d"/>
<rect x="12" y="3" width="1" height="1" fill="#322162"/>
<rect x="13" y="3" width="1" height="1" fill="#433078"/>
<rect x="5" y="4" width="1" height="1" fill="#261b54"/>
<rect x="6" y="4" width="1" height="1" fill="#a4a5a5"/>
<rect x="9" y="4" width="1" height="1" fill="#1f174b"/>
<rect x="10" y="4" width="1" height="1" fill="#170f3d"/>
<rect x="11" y="4" width="1" height="1" fill="#302062"/>
<rect x="12" y="4" width="1" height="1" fill="#302064"/>
<rect x="13" y="4" width="1" height="1" fill="#311e62"/>
<rect x="14" y="4" width="1" height="1" fill="#120931"/>
<rect x="4" y="5" width="1" height="1" fill="#574d49"/>
<rect x="5" y="5" width="1" height="1" fill="#776c50"/>
<rect x="9" y="5" width="1" height="1" fill="#110c2c"/>
<rect x="10" y="5" width="1" height="1" fill="#160d42"/>
<rect x="11" y="5" width="1" height="1" fill="#170c42"/>
<rect x="12" y="5" width="1" height="1" fill="#332163"/>
<rect x="13" y="5" width="1" height="1" fill="#332168"/>
<rect x="14" y="5" width="1" height="1" fill="#4b348c"/>
<rect x="4" y="6" width="1" height="1" fill="#fae47e"/>
<rect x="9" y="6" width="1" height="1" fill="#0e0a28"/>
<rect x="10" y="6" width="1" height="1" fill="#160f3b"/>
<rect x="11" y="6" width="1" height="1" fill="#180e42"/>
<rect x="12" y="6" width="1" height="1" fill="#312165"/>
<rect x="13" y="6" width="1" height="1" fill="#352266"/>
<rect x="14" y="6" width="1" height="1" fill="#321f62"/>
<rect x="15" y="6" width="1" height="1" fill="#352765"/>
<rect x="4" y="7" width="1" height="1" fill="#130900"/>
<rect x="5" y="7" width="1" height="1" fill="#a7885f"/>
<rect x="9" y="7" width="1" height="1" fill="#261d53"/>
<rect x="10" y="7" width="1" height="1" fill="#160e3c"/>
<rect x="11" y="7" width="1" height="1" fill="#160e40"/>
<rect x="12" y="7" width="1" height="1" fill="#190c43"/>
<rect x="13" y="7" width="1" height="1" fill="#352067"/>
<rect x="14" y="7" width="1" height="1" fill="#311e61"/>
<rect x="15" y="7" width="1" height="1" fill="#402a78"/>
<rect x="16" y="7" width="1" height="1" fill="#030206"/>
<rect x="8" y="8" width="1" height="1" fill="#7f8085"/>
<rect x="9" y="8" width="1" height="1" fill="#180e41"/>
<rect x="10" y="8" width="1" height="1" fill="#170d40"/>
<rect x="11" y="8" width="1" height="1" fill="#170d3f"/>
<rect x="12" y="8" width="1" height="1" fill="#241754"/>
<rect x="13" y="8" width="1" height="1" fill="#322260"/>
<rect x="14" y="8" width="1" height="1" fill="#332266"/>
<rect x="15" y="8" width="1" height="1" fill="#1e0f41"/>
<rect x="16" y="8" width="1" height="1" fill="#75338f"/>
<rect x="17" y="8" width="1" height="1" fill="#070113"/>
<rect x="18" y="8" width="1" height="1" fill="#050010"/>
<rect x="19" y="8" width="1" height="1" fill="#565559"/>
<rect x="20" y="8" width="1" height="1" fill="#646567"/>
<rect x="6" y="9" width="1" height="1" fill="#666669"/>
<rect x="7" y="9" width="1" height="1" fill="#010111"/>
<rect x="8" y="9" width="1" height="1" fill="#1c0a27"/>
<rect x="9" y="9" width="1" height="1" fill="#4a2868"/>
<rect x="10" y="9" width="1" height="1" fill="#11012a"/>
<rect x="11" y="9" width="1" height="1" fill="#0f0025"/>
<rect x="12" y="9" width="1" height="1" fill="#0b001d"/>
<rect x="13" y="9" width="1" height="1" fill="#68337f"/>
<rect x="14" y="9" width="1" height="1" fill="#75348e"/>
<rect x="15" y="9" width="1" height="1" fill="#692a84"/>
<rect x="16" y="9" width="1" height="1" fill="#5d2772"/>
<rect x="17" y="9" width="1" height="1" fill="#331e5f"/>
<rect x="18" y="9" width="1" height="1" fill="#331e64"/>
<rect x="19" y="9" width="1" height="1" fill="#362169"/>
<rect x="20" y="9" width="1" height="1" fill="#473283"/>
<rect x="21" y="9" width="1" height="1" fill="#433179"/>
<rect x="22" y="9" width="1" height="1" fill="#0d0a12"/>
<rect x="4" y="10" width="1" height="1" fill="#06011d"/>
<rect x="5" y="10" width="1" height="1" fill="#291d5a"/>
<rect x="6" y="10" width="1" height="1" fill="#170d40"/>
<rect x="7" y="10" width="1" height="1" fill="#160d3d"/>
<rect x="8" y="10" width="1" height="1" fill="#0a0320"/>
<rect x="9" y="10" width="1" height="1" fill="#481c66"/>
<rect x="10" y="10" width="1" height="1" fill="#481c6a"/>
<rect x="11" y="10" width="1" height="1" fill="#481b6c"/>
<rect x="12" y="10" width="1" height="1" fill="#431865"/>
<rect x="13" y="10" width="1" height="1" fill="#652984"/>
<rect x="14" y="10" width="1" height="1" fill="#603077"/>
<rect x="15" y="10" width="1" height="1" fill="#1b0a37"/>
<rect x="16" y="10" width="1" height="1" fill="#341e64"/>
<rect x="17" y="10" width="1" height="1" fill="#352063"/>
<rect x="18" y="10" width="2" height="1" fill="#342163"/>
<rect x="20" y="10" width="1" height="1" fill="#342160"/>
<rect x="21" y="10" width="1" height="1" fill="#352162"/>
<rect x="22" y="10" width="1" height="1" fill="#1c143c"/>
<rect x="3" y="11" width="1" height="1" fill="#1c1044"/>
<rect x="4" y="11" width="1" height="1" fill="#170e40"/>
<rect x="5" y="11" width="1" height="1" fill="#170e3f"/>
<rect x="6" y="11" width="1" height="1" fill="#170e41"/>
<rect x="7" y="11" width="1" height="1" fill="#170f42"/>
<rect x="8" y="11" width="1" height="1" fill="#171042"/>
<rect x="9" y="11" width="1" height="1" fill="#160f37"/>
<rect x="10" y="11" width="1" height="1" fill="#151037"/>
<rect x="11" y="11" width="1" height="1" fill="#1e1548"/>
<rect x="12" y="11" width="1" height="1" fill="#2e205a"/>
<rect x="13" y="11" width="1" height="1" fill="#322161"/>
<rect x="14" y="11" width="1" height="1" fill="#332061"/>
<rect x="15" y="11" width="1" height="1" fill="#342160"/>
<rect x="16" y="11" width="1" height="1" fill="#342163"/>
<rect x="17" y="11" width="1" height="1" fill="#341f66"/>
<rect x="18" y="11" width="1" height="1" fill="#332066"/>
<rect x="19" y="11" width="1" height="1" fill="#351f61"/>
<rect x="20" y="11" width="1" height="1" fill="#3b2772"/>
<rect x="21" y="11" width="1" height="1" fill="#050215"/>
<rect x="3" y="12" width="1" height="1" fill="#19103c"/>
<rect x="4" y="12" width="1" height="1" fill="#170e41"/>
<rect x="5" y="12" width="1" height="1" fill="#170d40"/>
<rect x="6" y="12" width="1" height="1" fill="#191046"/>
<rect x="7" y="12" width="1" height="1" fill="#1b0e49"/>
<rect x="8" y="12" width="1" height="1" fill="#291b59"/>
<rect x="9" y="12" width="1" height="1" fill="#312161"/>
<rect x="10" y="12" width="1" height="1" fill="#322062"/>
<rect x="11" y="12" width="1" height="1" fill="#341f65"/>
<rect x="12" y="12" width="1" height="1" fill="#35216a"/>
<rect x="13" y="12" width="1" height="1" fill="#342066"/>
<rect x="14" y="12" width="1" height="1" fill="#311e63"/>
<rect x="15" y="12" width="1" height="1" fill="#332060"/>
<rect x="16" y="12" width="1" height="1" fill="#38246c"/>
<rect x="17" y="12" width="1" height="1" fill="#503d91"/>
<rect x="18" y="12" width="1" height="1" fill="#342564"/>
<rect x="19" y="12" width="1" height="1" fill="#040110"/>
<rect x="5" y="13" width="1" height="1" fill="#515157"/>
<rect x="6" y="13" width="1" height="1" fill="#1b1534"/>
<rect x="7" y="13" width="1" height="1" fill="#2b2055"/>
<rect x="8" y="13" width="1" height="1" fill="#322560"/>
<rect x="9" y="13" width="1" height="1" fill="#322561"/>
<rect x="10" y="13" width="1" height="1" fill="#2e2259"/>
<rect x="11" y="13" width="1" height="1" fill="#32265c"/>
<rect x="12" y="13" width="1" height="1" fill="#31245e"/>
<rect x="13" y="13" width="1" height="1" fill="#2a1e52"/>
<rect x="14" y="13" width="1" height="1" fill="#070520"/>
<rect x="15" y="13" width="1" height="1" fill="#090b1f"/>
<rect x="16" y="13" width="1" height="1" fill="#3f3d48"/>
<rect x="8" y="14" width="1" height="1" fill="#636d84"/>
<rect x="9" y="14" width="1" height="1" fill="#62708d"/>
<rect x="10" y="14" width="1" height="1" fill="#5f6d89"/>
<rect x="11" y="14" width="1" height="1" fill="#6e7c98"/>
<rect x="12" y="14" width="1" height="1" fill="#4e5b7d"/>
<rect x="13" y="14" width="1" height="1" fill="#657490"/>
<rect x="14" y="14" width="1" height="1" fill="#687590"/>
<rect x="15" y="14" width="1" height="1" fill="#a8b1c9"/>
<rect x="16" y="14" width="1" height="1" fill="#9d8995"/>
<rect x="7" y="15" width="1" height="1" fill="#67666a"/>
<rect x="8" y="15" width="1" height="1" fill="#7884a0"/>
<rect x="9" y="15" width="1" height="1" fill="#7f8aa8"/>
<rect x="10" y="15" width="1" height="1" fill="#8a99b3"/>
<rect x="11" y="15" width="1" height="1" fill="#848fa9"/>
<rect x="12" y="15" width="1" height="1" fill="#677091"/>
<rect x="13" y="15" width="1" height="1" fill="#626f8f"/>
<rect x="14" y="15" width="1" height="1" fill="#9ea8c4"/>
<rect x="15" y="15" width="1" height="1" fill="#989fb2"/>
<rect x="7" y="16" width="1" height="1" fill="#a0a5b6"/>
<rect x="8" y="16" width="1" height="1" fill="#808aa1"/>
<rect x="9" y="16" width="1" height="1" fill="#7f8baa"/>
<rect x="10" y="16" width="1" height="1" fill="#a3aac6"/>
<rect x="11" y="16" width="1" height="1" fill="#a8aec9"/>
<rect x="12" y="16" width="1" height="1" fill="#95a0b8"/>
<rect x="13" y="16" width="1" height="1" fill="#606d8a"/>
<rect x="14" y="16" width="1" height="1" fill="#7d89a4"/>
<rect x="15" y="16" width="1" height="1" fill="#39405a"/>
<rect x="5" y="17" width="1" height="1" fill="#08080f"/>
<rect x="7" y="17" width="1" height="1" fill="#939cb6"/>
<rect x="8" y="17" width="1" height="1" fill="#a8afcc"/>
<rect x="9" y="17" width="1" height="1" fill="#8d95b0"/>
<rect x="11" y="17" width="1" height="1" fill="#a3aec9"/>
<rect x="15" y="17" width="1" height="1" fill="#010007"/>
<rect x="16" y="17" width="1" height="1" fill="#626b80"/>
<rect x="4" y="18" width="1" height="1" fill="#a4aab8"/>
<rect x="5" y="18" width="1" height="1" fill="#80869a"/>
<rect x="8" y="18" width="1" height="1" fill="#8992b0"/>
<rect x="11" y="18" width="1" height="1" fill="#939db8"/>
<rect x="12" y="18" width="1" height="1" fill="#95a0b7"/>
<rect x="15" y="18" width="1" height="1" fill="#211850"/>
<rect x="16" y="18" width="1" height="1" fill="#23125a"/>
<rect x="17" y="18" width="1" height="1" fill="#0b0824"/>
<rect x="4" y="19" width="1" height="1" fill="#222323"/>
<rect x="5" y="19" width="1" height="1" fill="#9399a8"/>
<rect x="10" y="19" width="1" height="1" fill="#a5aec9"/>
<rect x="15" y="19" width="1" height="1" fill="#251758"/>
<rect x="16" y="19" width="1" height="1" fill="#432a86"/>
<rect x="17" y="19" width="1" height="1" fill="#442b8b"/>
<rect x="18" y="19" width="1" height="1" fill="#140d2e"/>
<rect x="3" y="20" width="1" height="1" fill="#212128"/>
<rect x="4" y="20" width="1" height="1" fill="#03050b"/>
<rect x="14" y="20" width="1" height="1" fill="#5d6174"/>
<rect x="15" y="20" width="1" height="1" fill="#0f0835"/>
<rect x="16" y="20" width="1" height="1" fill="#2a185a"/>
<rect x="17" y="20" width="1" height="1" fill="#42298b"/>
<rect x="18" y="20" width="1" height="1" fill="#442a8a"/>
<rect x="5" y="21" width="1" height="1" fill="#6f7994"/>
<rect x="14" y="21" width="1" height="1" fill="#0e052b"/>
<rect x="15" y="21" width="1" height="1" fill="#52565f"/>
<rect x="16" y="21" width="1" height="1" fill="#2e1a60"/>
<rect x="17" y="21" width="1" height="1" fill="#331d69"/>
<rect x="18" y="21" width="1" height="1" fill="#3e2584"/>
<rect x="19" y="21" width="1" height="1" fill="#2b1856"/>
<rect x="14" y="22" width="1" height="1" fill="#110544"/>
<rect x="15" y="22" width="1" height="1" fill="#150d3b"/>
<rect x="16" y="22" width="1" height="1" fill="#120637"/>
<rect x="17" y="22" width="1" height="1" fill="#271c65"/>
<rect x="18" y="22" width="1" height="1" fill="#4c8dc2"/>
<rect x="19" y="22" width="1" height="1" fill="#5796c7"/>
<rect x="20" y="22" width="1" height="1" fill="#000215"/>
<rect x="4" y="23" width="1" height="1" fill="#878faa"/>
<rect x="5" y="23" width="1" height="1" fill="#9fa4b8"/>
<rect x="13" y="23" width="1" height="1" fill="#97a1bb"/>
<rect x="14" y="23" width="1" height="1" fill="#120a3b"/>
<rect x="15" y="23" width="1" height="1" fill="#1e0a4d"/>
<rect x="16" y="23" width="1" height="1" fill="#366e9a"/>
<rect x="17" y="23" width="1" height="1" fill="#2b468b"/>
<rect x="18" y="23" width="1" height="1" fill="#020414"/>
<rect x="19" y="23" width="1" height="1" fill="#110438"/>
<rect x="20" y="23" width="1" height="1" fill="#4e4e56"/>
<rect x="4" y="24" width="1" height="1" fill="#7b7e90"/>
<rect x="5" y="24" width="1" height="1" fill="#2f3249"/>
<rect x="9" y="24" width="1" height="1" fill="#7883a2"/>
<rect x="11" y="24" width="1" height="1" fill="#697791"/>
<rect x="13" y="24" width="1" height="1" fill="#606d8c"/>
<rect x="14" y="24" width="1" height="1" fill="#1f2132"/>
<rect x="15" y="24" width="1" height="1" fill="#0b155b"/>
<rect x="16" y="24" width="1" height="1" fill="#204661"/>
<rect x="17" y="24" width="1" height="1" fill="#0f042c"/>
<rect x="18" y="24" width="1" height="1" fill="#2a1858"/>
<rect x="19" y="24" width="1" height="1" fill="#39206e"/>
<rect x="20" y="24" width="1" height="1" fill="#1f1346"/>
<rect x="23" y="24" width="1" height="1" fill="#03040d"/>
<rect x="3" y="25" width="1" height="1" fill="#292a30"/>
<rect x="4" y="25" width="1" height="1" fill="#222132"/>
<rect x="5" y="25" width="1" height="1" fill="#03011a"/>
<rect x="7" y="25" width="1" height="1" fill="#65708d"/>
<rect x="9" y="25" width="1" height="1" fill="#949dbd"/>
<rect x="11" y="25" width="1" height="1" fill="#747f9a"/>
<rect x="13" y="25" width="1" height="1" fill="#5c6888"/>
<rect x="14" y="25" width="1" height="1" fill="#8a93a9"/>
<rect x="15" y="25" width="1" height="1" fill="#040316"/>
<rect x="16" y="25" width="1" height="1" fill="#05021c"/>
<rect x="17" y="25" width="1" height="1" fill="#140839"/>
<rect x="18" y="25" width="1" height="1" fill="#311c5f"/>
<rect x="19" y="25" width="1" height="1" fill="#2e1a5b"/>
<rect x="20" y="25" width="1" height="1" fill="#26135c"/>
<rect x="21" y="25" width="1" height="1" fill="#2a1d52"/>
<rect x="22" y="25" width="1" height="1" fill="#382567"/>
<rect x="23" y="25" width="1" height="1" fill="#382078"/>
<rect x="3" y="26" width="1" height="1" fill="#37216c"/>
<rect x="4" y="26" width="1" height="1" fill="#110841"/>
<rect x="5" y="26" width="1" height="1" fill="#0d0534"/>
<rect x="6" y="26" width="1" height="1" fill="#646c88"/>
<rect x="7" y="26" width="1" height="1" fill="#878eaa"/>
<rect x="8" y="26" width="1" height="1" fill="#969db9"/>
<rect x="9" y="26" width="1" height="1" fill="#929cb7"/>
<rect x="10" y="26" width="1" height="1" fill="#a1a9c5"/>
<rect x="11" y="26" width="1" height="1" fill="#939ebc"/>
<rect x="12" y="26" width="1" height="1" fill="#717c99"/>
<rect x="13" y="26" width="1" height="1" fill="#727c9c"/>
<rect x="14" y="26" width="1" height="1" fill="#0a052a"/>
<rect x="15" y="26" width="1" height="1" fill="#292742"/>
<rect x="16" y="26" width="1" height="1" fill="#0a052f"/>
<rect x="17" y="26" width="1" height="1" fill="#120840"/>
<rect x="18" y="26" width="1" height="1" fill="#301e61"/>
<rect x="19" y="26" width="1" height="1" fill="#311c6f"/>
<rect x="20" y="26" width="1" height="1" fill="#120544"/>
<rect x="21" y="26" width="1" height="1" fill="#200e53"/>
<rect x="22" y="26" width="1" height="1" fill="#1c0a4e"/>
<rect x="23" y="26" width="1" height="1" fill="#311e6a"/>
<rect x="2" y="27" width="1" height="1" fill="#130d2d"/>
<rect x="3" y="27" width="1" height="1" fill="#432a81"/>
<rect x="4" y="27" width="1" height="1" fill="#140747"/>
<rect x="5" y="27" width="1" height="1" fill="#0e0536"/>
<rect x="6" y="27" width="1" height="1" fill="#030314"/>
<rect x="7" y="27" width="1" height="1" fill="#8c94b1"/>
<rect x="8" y="27" width="1" height="1" fill="#5d6785"/>
<rect x="9" y="27" width="1" height="1" fill="#959cb6"/>
<rect x="10" y="27" width="1" height="1" fill="#74819c"/>
<rect x="11" y="27" width="1" height="1" fill="#9199b7"/>
<rect x="12" y="27" width="1" height="1" fill="#576486"/>
<rect x="13" y="27" width="1" height="1" fill="#58627c"/>
<rect x="14" y="27" width="1" height="1" fill="#0e053a"/>
<rect x="15" y="27" width="1" height="1" fill="#1c134c"/>
<rect x="16" y="27" width="1" height="1" fill="#0b0431"/>
<rect x="17" y="27" width="1" height="1" fill="#110a3b"/>
<rect x="18" y="27" width="1" height="1" fill="#110841"/>
<rect x="19" y="27" width="1" height="1" fill="#120943"/>
<rect x="20" y="27" width="1" height="1" fill="#331d72"/>
<rect x="21" y="27" width="1" height="1" fill="#27155a"/>
<rect x="22" y="27" width="1" height="1" fill="#2e1d66"/>
<rect x="23" y="27" width="1" height="1" fill="#2c1b62"/>
<rect x="0" y="28" width="1" height="1" fill="#00040d"/>
<rect x="1" y="28" width="1" height="1" fill="#422b8b"/>
<rect x="2" y="28" width="1" height="1" fill="#321f68"/>
<rect x="3" y="28" width="1" height="1" fill="#35226c"/>
<rect x="4" y="28" width="1" height="1" fill="#241354"/>
<rect x="5" y="28" width="1" height="1" fill="#130943"/>
<rect x="6" y="28" width="1" height="1" fill="#0f0838"/>
<rect x="7" y="28" width="1" height="1" fill="#232634"/>
<rect x="8" y="28" width="1" height="1" fill="#4e5683"/>
<rect x="9" y="28" width="1" height="1" fill="#939db9"/>
<rect x="10" y="28" width="1" height="1" fill="#727c9a"/>
<rect x="11" y="28" width="1" height="1" fill="#6b7695"/>
<rect x="12" y="28" width="1" height="1" fill="#505465"/>
<rect x="13" y="28" width="1" height="1" fill="#030613"/>
<rect x="14" y="28" width="1" height="1" fill="#1c1147"/>
<rect x="15" y="28" width="1" height="1" fill="#150b3c"/>
<rect x="16" y="28" width="1" height="1" fill="#10043d"/>
<rect x="17" y="28" width="1" height="1" fill="#02010b"/>
<rect x="18" y="28" width="1" height="1" fill="#140949"/>
<rect x="19" y="28" width="1" height="1" fill="#140943"/>
<rect x="20" y="28" width="1" height="1" fill="#28175d"/>
<rect x="21" y="28" width="1" height="1" fill="#341f67"/>
<rect x="22" y="28" width="1" height="1" fill="#301c5e"/>
<rect x="23" y="28" width="1" height="1" fill="#130842"/>
<rect x="0" y="29" width="1" height="1" fill="#46aad6"/>
<rect x="1" y="29" width="1" height="1" fill="#391e71"/>
<rect x="2" y="29" width="1" height="1" fill="#3c2475"/>
<rect x="3" y="29" width="1" height="1" fill="#341e6a"/>
<rect x="4" y="29" width="1" height="1" fill="#130943"/>
<rect x="5" y="29" width="1" height="1" fill="#140943"/>
<rect x="6" y="29" width="1" height="1" fill="#05002c"/>
<rect x="7" y="29" width="1" height="1" fill="#b1b0b0"/>
<rect x="8" y="29" width="1" height="1" fill="#3c3f59"/>
<rect x="9" y="29" width="1" height="1" fill="#9499b8"/>
<rect x="10" y="29" width="1" height="1" fill="#535e83"/>
<rect x="11" y="29" width="1" height="1" fill="#1c1f30"/>
<rect x="12" y="29" width="1" height="1" fill="#81829b"/>
<rect x="13" y="29" width="1" height="1" fill="#140d38"/>
<rect x="14" y="29" width="1" height="1" fill="#1b133f"/>
<rect x="15" y="29" width="1" height="1" fill="#170f43"/>
<rect x="16" y="29" width="1" height="1" fill="#07002e"/>
<rect x="17" y="29" width="1" height="1" fill="#fdfdfe"/>
<rect x="18" y="29" width="1" height="1" fill="#0c0836"/>
<rect x="19" y="29" width="1" height="1" fill="#130942"/>
<rect x="20" y="29" width="1" height="1" fill="#130841"/>
<rect x="21" y="29" width="1" height="1" fill="#140944"/>
<rect x="22" y="29" width="1" height="1" fill="#140946"/>
<rect x="23" y="29" width="1" height="1" fill="#130843"/>
<rect x="0" y="30" width="1" height="1" fill="#225191"/>
<rect x="1" y="30" width="1" height="1" fill="#341d69"/>
<rect x="2" y="30" width="1" height="1" fill="#3c2575"/>
<rect x="3" y="30" width="1" height="1" fill="#150944"/>
<rect x="4" y="30" width="1" height="1" fill="#130946"/>
<rect x="5" y="30" width="1" height="1" fill="#100938"/>
<rect x="6" y="30" width="1" height="1" fill="#04021a"/>
<rect x="7" y="30" width="1" height="1" fill="#fdfefb"/>
<rect x="8" y="30" width="1" height="1" fill="#060012"/>
<rect x="9" y="30" width="1" height="1" fill="#848ba3"/>
<rect x="10" y="30" width="1" height="1" fill="#545d72"/>
<rect x="11" y="30" width="1" height="1" fill="#220a50"/>
<rect x="12" y="30" width="1" height="1" fill="#441e63"/>
<rect x="13" y="30" width="1" height="1" fill="#4f2172"/>
<rect x="14" y="30" width="1" height="1" fill="#471f6b"/>
<rect x="15" y="30" width="1" height="1" fill="#492474"/>
<rect x="16" y="30" width="1" height="1" fill="#272b69"/>
<rect x="17" y="30" width="1" height="1" fill="#efeff0"/>
<rect x="18" y="30" width="1" height="1" fill="#baced5"/>
<rect x="19" y="30" width="1" height="1" fill="#19305f"/>
<rect x="20" y="30" width="1" height="1" fill="#181c56"/>
<rect x="21" y="30" width="1" height="1" fill="#160945"/>
<rect x="22" y="30" width="1" height="1" fill="#130b44"/>
<rect x="23" y="30" width="1" height="1" fill="#150b48"/>
<rect x="0" y="31" width="1" height="1" fill="#1e4b80"/>
<rect x="1" y="31" width="1" height="1" fill="#231359"/>
<rect x="2" y="31" width="1" height="1" fill="#1d0f4e"/>
<rect x="3" y="31" width="1" height="1" fill="#140743"/>
<rect x="4" y="31" width="1" height="1" fill="#140a44"/>
<rect x="5" y="31" width="1" height="1" fill="#130a40"/>
<rect x="6" y="31" width="1" height="1" fill="#616165"/>
<rect x="7" y="31" width="1" height="1" fill="#fefdfd"/>
<rect x="8" y="31" width="1" height="1" fill="#030211"/>
<rect x="9" y="31" width="1" height="1" fill="#686b78"/>
<rect x="10" y="31" width="1" height="1" fill="#07031b"/>
<rect x="11" y="31" width="1" height="1" fill="#3c1563"/>
<rect x="12" y="31" width="1" height="1" fill="#411961"/>
<rect x="13" y="31" width="1" height="1" fill="#4a226a"/>
<rect x="14" y="31" width="1" height="1" fill="#4579a3"/>
<rect x="15" y="31" width="1" height="1" fill="#283361"/>
<rect x="16" y="31" width="1" height="1" fill="#1b3667"/>
<rect x="17" y="31" width="1" height="1" fill="#2f5971"/>
<rect x="18" y="31" width="1" height="1" fill="#74f3f4"/>
<rect x="19" y="31" width="1" height="1" fill="#181d3f"/>
<rect x="20" y="31" width="1" height="1" fill="#1b4163"/>
<rect x="21" y="31" width="1" height="1" fill="#19275e"/>
<rect x="22" y="31" width="1" height="1" fill="#160b48"/>
<rect x="23" y="31" width="1" height="1" fill="#13093f"/>
<rect x="0" y="32" width="1" height="1" fill="#153f6a"/>
<rect x="1" y="32" width="1" height="1" fill="#130a44"/>
<rect x="2" y="32" width="1" height="1" fill="#130945"/>
<rect x="3" y="32" width="1" height="1" fill="#140945"/>
<rect x="4" y="32" width="1" height="1" fill="#140b42"/>
<rect x="5" y="32" width="1" height="1" fill="#11093d"/>
<rect x="6" y="32" width="1" height="1" fill="#fefefb"/>
<rect x="7" y="32" width="1" height="1" fill="#535259"/>
<rect x="8" y="32" width="1" height="1" fill="#130642"/>
<rect x="9" y="32" width="1" height="1" fill="#150746"/>
<rect x="10" y="32" width="1" height="1" fill="#190a47"/>
<rect x="11" y="32" width="1" height="1" fill="#10073b"/>
<rect x="12" y="32" width="1" height="1" fill="#150942"/>
<rect x="13" y="32" width="1" height="1" fill="#1d1b5e"/>
<rect x="14" y="32" width="1" height="1" fill="#4ebdcc"/>
<rect x="15" y="32" width="1" height="1" fill="#ddd5bd"/>
<rect x="16" y="32" width="1" height="1" fill="#6cc4e6"/>
<rect x="17" y="32" width="1" height="1" fill="#2c3846"/>
<rect x="18" y="32" width="1" height="1" fill="#57435f"/>
<rect x="19" y="32" width="1" height="1" fill="#ece6b2"/>
<rect x="20" y="32" width="1" height="1" fill="#72cbdb"/>
<rect x="21" y="32" width="1" height="1" fill="#0f2f4f"/>
<rect x="22" y="32" width="1" height="1" fill="#121a50"/>
<rect x="23" y="32" width="1" height="1" fill="#1f1752"/>
<rect x="0" y="33" width="1" height="1" fill="#4192b6"/>
<rect x="1" y="33" width="1" height="1" fill="#140943"/>
<rect x="2" y="33" width="1" height="1" fill="#150a44"/>
<rect x="3" y="33" width="1" height="1" fill="#140b44"/>
<rect x="4" y="33" width="1" height="1" fill="#150a45"/>
<rect x="5" y="33" width="1" height="1" fill="#020017"/>
<rect x="6" y="33" width="1" height="1" fill="#fdfdfc"/>
<rect x="7" y="33" width="1" height="1" fill="#10072e"/>
<rect x="8" y="33" width="1" height="1" fill="#2c1c5e"/>
<rect x="9" y="33" width="1" height="1" fill="#2e1d62"/>
<rect x="10" y="33" width="1" height="1" fill="#26175b"/>
<rect x="11" y="33" width="1" height="1" fill="#25155b"/>
<rect x="12" y="33" width="1" height="1" fill="#120944"/>
<rect x="13" y="33" width="1" height="1" fill="#1c215b"/>
<rect x="14" y="33" width="1" height="1" fill="#0a4155"/>
<rect x="15" y="33" width="1" height="1" fill="#dac1a3"/>
<rect x="16" y="33" width="1" height="1" fill="#6a5068"/>
<rect x="17" y="33" width="1" height="1" fill="#bcaaa2"/>
<rect x="18" y="33" width="1" height="1" fill="#e1cab2"/>
<rect x="19" y="33" width="1" height="1" fill="#e0c7b4"/>
<rect x="20" y="33" width="1" height="1" fill="#53657b"/>
<rect x="23" y="33" width="1" height="1" fill="#131244"/>
<rect x="0" y="34" width="1" height="1" fill="#05144c"/>
<rect x="1" y="34" width="1" height="1" fill="#110842"/>
<rect x="2" y="34" width="1" height="1" fill="#130943"/>
<rect x="3" y="34" width="1" height="1" fill="#140a45"/>
<rect x="4" y="34" width="1" height="1" fill="#130947"/>
<rect x="6" y="34" width="1" height="1" fill="#313236"/>
<rect x="7" y="34" width="1" height="1" fill="#2b1a60"/>
<rect x="8" y="34" width="1" height="1" fill="#140542"/>
<rect x="9" y="34" width="1" height="1" fill="#2d1c62"/>
<rect x="10" y="34" width="1" height="1" fill="#25175c"/>
<rect x="11" y="34" width="1" height="1" fill="#2a1b60"/>
<rect x="12" y="34" width="1" height="1" fill="#12063f"/>
<rect x="13" y="34" width="1" height="1" fill="#25175f"/>
<rect x="14" y="34" width="1" height="1" fill="#2f7d9d"/>
<rect x="15" y="34" width="1" height="1" fill="#caa3ac"/>
<rect x="16" y="34" width="1" height="1" fill="#ded3b5"/>
<rect x="17" y="34" width="1" height="1" fill="#d7c9cb"/>
<rect x="18" y="34" width="1" height="1" fill="#cebcb2"/>
<rect x="19" y="34" width="1" height="1" fill="#7c5584"/>
<rect x="20" y="34" width="1" height="1" fill="#f0e3ba"/>
<rect x="21" y="34" width="1" height="1" fill="#a1fbf3"/>
<rect x="0" y="35" width="1" height="1" fill="#09073c"/>
<rect x="1" y="35" width="1" height="1" fill="#163b67"/>
<rect x="2" y="35" width="1" height="1" fill="#140845"/>
<rect x="3" y="35" width="1" height="1" fill="#120843"/>
<rect x="4" y="35" width="1" height="1" fill="#282634"/>
<rect x="6" y="35" width="1" height="1" fill="#070229"/>
<rect x="7" y="35" width="1" height="1" fill="#2b1b5d"/>
<rect x="8" y="35" width="1" height="1" fill="#241357"/>
<rect x="9" y="35" width="1" height="1" fill="#2d1c62"/>
<rect x="10" y="35" width="1" height="1" fill="#2a1b60"/>
<rect x="11" y="35" width="1" height="1" fill="#2c1b61"/>
<rect x="12" y="35" width="1" height="1" fill="#211552"/>
<rect x="13" y="35" width="1" height="1" fill="#2c1c62"/>
<rect x="14" y="35" width="1" height="1" fill="#223b76"/>
<rect x="15" y="35" width="1" height="1" fill="#1b2540"/>
<rect x="16" y="35" width="1" height="1" fill="#f2e2ab"/>
<rect x="17" y="35" width="1" height="1" fill="#ead4af"/>
<rect x="18" y="35" width="1" height="1" fill="#eedbb2"/>
<rect x="19" y="35" width="1" height="1" fill="#c5a3a4"/>
<rect x="20" y="35" width="1" height="1" fill="#e9d5b2"/>
<rect x="21" y="35" width="1" height="1" fill="#58a0b5"/>
<rect x="0" y="36" width="1" height="1" fill="#1c4157"/>
<rect x="1" y="36" width="1" height="1" fill="#0a0a4c"/>
<rect x="2" y="36" width="1" height="1" fill="#0e0a44"/>
<rect x="3" y="36" width="1" height="1" fill="#090522"/>
<rect x="6" y="36" width="1" height="1" fill="#2d1c65"/>
<rect x="7" y="36" width="3" height="1" fill="#2d1c62"/>
<rect x="10" y="36" width="1" height="1" fill="#2c1b61"/>
<rect x="11" y="36" width="1" height="1" fill="#2d1c62"/>
<rect x="12" y="36" width="1" height="1" fill="#2c1b61"/>
<rect x="13" y="36" width="1" height="1" fill="#2e1c63"/>
<rect x="14" y="36" width="1" height="1" fill="#141a5b"/>
<rect x="15" y="36" width="1" height="1" fill="#47bdc9"/>
<rect x="16" y="36" width="1" height="1" fill="#d1b5a2"/>
<rect x="17" y="36" width="1" height="1" fill="#4c3448"/>
<rect x="18" y="36" width="1" height="1" fill="#f2dac0"/>
<rect x="19" y="36" width="1" height="1" fill="#e6cbb8"/>
<rect x="20" y="36" width="1" height="1" fill="#c3a4b0"/>
<rect x="0" y="37" width="1" height="1" fill="#353239"/>
<rect x="1" y="37" width="1" height="1" fill="#3472a0"/>
<rect x="2" y="37" width="1" height="1" fill="#02041d"/>
<rect x="5" y="37" width="1" height="1" fill="#060510"/>
<rect x="6" y="37" width="1" height="1" fill="#2d1b62"/>
<rect x="7" y="37" width="3" height="1" fill="#2d1c62"/>
<rect x="10" y="37" width="1" height="1" fill="#2c1b61"/>
<rect x="11" y="37" width="1" height="1" fill="#2d1c62"/>
<rect x="12" y="37" width="1" height="1" fill="#2c1b61"/>
<rect x="13" y="37" width="1" height="1" fill="#2d1b63"/>
<rect x="14" y="37" width="1" height="1" fill="#1b0f54"/>
<rect x="15" y="37" width="1" height="1" fill="#137b96"/>
<rect x="16" y="37" width="1" height="1" fill="#c69fa8"/>
<rect x="17" y="37" width="1" height="1" fill="#e9dcb3"/>
<rect x="18" y="37" width="1" height="1" fill="#d5baa2"/>
<rect x="19" y="37" width="1" height="1" fill="#b4a598"/>
<rect x="20" y="37" width="1" height="1" fill="#524670"/>
<rect x="21" y="37" width="1" height="1" fill="#72608a"/>
<rect x="5" y="38" width="1" height="1" fill="#271950"/>
<rect x="6" y="38" width="1" height="1" fill="#2e1d61"/>
<rect x="7" y="38" width="2" height="1" fill="#2d1c62"/>
<rect x="9" y="38" width="1" height="1" fill="#2c1b61"/>
<rect x="10" y="38" width="4" height="1" fill="#2d1c62"/>
<rect x="14" y="38" width="1" height="1" fill="#1e0b4f"/>
<rect x="15" y="38" width="1" height="1" fill="#1a4f7c"/>
<rect x="16" y="38" width="1" height="1" fill="#543e70"/>
<rect x="17" y="38" width="1" height="1" fill="#615467"/>
<rect x="18" y="38" width="1" height="1" fill="#2da8b9"/>
<rect x="19" y="38" width="1" height="1" fill="#122550"/>
<rect x="4" y="39" width="1" height="1" fill="#02000a"/>
<rect x="5" y="39" width="1" height="1" fill="#2d1d60"/>
<rect x="6" y="39" width="7" height="1" fill="#2d1c62"/>
<rect x="13" y="39" width="1" height="1" fill="#2c1b61"/>
<rect x="14" y="39" width="1" height="1" fill="#1e0f52"/>
<rect x="15" y="39" width="1" height="1" fill="#2a2d6b"/>
<rect x="16" y="39" width="1" height="1" fill="#264d81"/>
<rect x="17" y="39" width="1" height="1" fill="#214879"/>
<rect x="18" y="39" width="1" height="1" fill="#2c3470"/>
<rect x="19" y="39" width="1" height="1" fill="#140a3e"/>
<rect x="4" y="40" width="1" height="1" fill="#2b1e58"/>
<rect x="5" y="40" width="1" height="1" fill="#2e1d61"/>
<rect x="6" y="40" width="7" height="1" fill="#2d1c62"/>
<rect x="13" y="40" width="1" height="1" fill="#2d1c63"/>
<rect x="14" y="40" width="1" height="1" fill="#1f1055"/>
<rect x="15" y="40" width="1" height="1" fill="#2b1d61"/>
<rect x="16" y="40" width="1" height="1" fill="#2c1c60"/>
<rect x="17" y="40" width="1" height="1" fill="#28185d"/>
<rect x="18" y="40" width="1" height="1" fill="#1e114d"/>
<rect x="19" y="40" width="1" height="1" fill="#2c1f61"/>
<rect x="3" y="41" width="1" height="1" fill="#060317"/>
<rect x="4" y="41" width="1" height="1" fill="#2f1e63"/>
<rect x="5" y="41" width="3" height="1" fill="#2d1c62"/>
<rect x="8" y="41" width="1" height="1" fill="#2c1b61"/>
<rect x="9" y="41" width="5" height="1" fill="#2d1c62"/>
<rect x="14" y="41" width="1" height="1" fill="#201156"/>
<rect x="15" y="41" width="1" height="1" fill="#2c1d62"/>
<rect x="16" y="41" width="1" height="1" fill="#2b1c5e"/>
<rect x="17" y="41" width="1" height="1" fill="#2b1960"/>
<rect x="18" y="41" width="1" height="1" fill="#17084c"/>
<rect x="19" y="41" width="1" height="1" fill="#2f1f65"/>
<rect x="2" y="42" width="1" height="1" fill="#929294"/>
<rect x="3" y="42" width="1" height="1" fill="#2d1b5e"/>
<rect x="4" y="42" width="1" height="1" fill="#2e1d64"/>
<rect x="5" y="42" width="1" height="1" fill="#2c1b60"/>
<rect x="6" y="42" width="1" height="1" fill="#2c1b61"/>
<rect x="7" y="42" width="6" height="1" fill="#2d1c62"/>
<rect x="13" y="42" width="1" height="1" fill="#2d1c63"/>
<rect x="14" y="42" width="1" height="1" fill="#26175b"/>
<rect x="15" y="42" width="1" height="1" fill="#2c1b61"/>
<rect x="16" y="42" width="1" height="1" fill="#2b1a60"/>
<rect x="17" y="42" width="1" height="1" fill="#2f1969"/>
<rect x="18" y="42" width="1" height="1" fill="#18094e"/>
<rect x="19" y="42" width="1" height="1" fill="#2c1b63"/>
<rect x="20" y="42" width="1" height="1" fill="#828187"/>
<rect x="2" y="43" width="1" height="1" fill="#251b4d"/>
<rect x="3" y="43" width="1" height="1" fill="#2e1a5f"/>
<rect x="4" y="43" width="1" height="1" fill="#2b1b5d"/>
<rect x="5" y="43" width="1" height="1" fill="#2e1c64"/>
<rect x="6" y="43" width="1" height="1" fill="#2d1c62"/>
<rect x="7" y="43" width="1" height="1" fill="#2d1c63"/>
<rect x="8" y="43" width="1" height="1" fill="#251459"/>
<rect x="9" y="43" width="1" height="1" fill="#2e1c62"/>
<rect x="10" y="43" width="1" height="1" fill="#2c1b62"/>
<rect x="11" y="43" width="3" height="1" fill="#2d1c62"/>
<rect x="14" y="43" width="1" height="1" fill="#2d1d62"/>
<rect x="15" y="43" width="1" height="1" fill="#2c1b61"/>
<rect x="16" y="43" width="1" height="1" fill="#2b1a60"/>
<rect x="17" y="43" width="1" height="1" fill="#3c257e"/>
<rect x="18" y="43" width="1" height="1" fill="#231355"/>
<rect x="19" y="43" width="1" height="1" fill="#2d1c61"/>
<rect x="20" y="43" width="1" height="1" fill="#050016"/>
<rect x="1" y="44" width="1" height="1" fill="#040015"/>
<rect x="2" y="44" width="1" height="1" fill="#2e1d65"/>
<rect x="3" y="44" width="1" height="1" fill="#2d1c64"/>
<rect x="4" y="44" width="1" height="1" fill="#110340"/>
<rect x="5" y="44" width="1" height="1" fill="#2e1b61"/>
<rect x="6" y="44" width="1" height="1" fill="#2d1c62"/>
<rect x="7" y="44" width="1" height="1" fill="#2c1d62"/>
<rect x="8" y="44" width="1" height="1" fill="#110344"/>
<rect x="9" y="44" width="1" height="1" fill="#2f1b62"/>
<rect x="10" y="44" width="4" height="1" fill="#2d1c62"/>
<rect x="14" y="44" width="1" height="1" fill="#2c1b61"/>
<rect x="15" y="44" width="2" height="1" fill="#2b1a60"/>
<rect x="17" y="44" width="1" height="1" fill="#3a237b"/>
<rect x="18" y="44" width="1" height="1" fill="#2a1b5d"/>
<rect x="19" y="44" width="1" height="1" fill="#2e1b61"/>
<rect x="20" y="44" width="1" height="1" fill="#1e1044"/>
<rect x="0" y="45" width="1" height="1" fill="#05000c"/>
<rect x="1" y="45" width="1" height="1" fill="#3e2c7a"/>
<rect x="2" y="45" width="1" height="1" fill="#2d1d61"/>
<rect x="3" y="45" width="1" height="1" fill="#1a0b50"/>
<rect x="4" y="45" width="1" height="1" fill="#2e1b64"/>
<rect x="5" y="45" width="1" height="1" fill="#422b80"/>
<rect x="6" y="45" width="1" height="1" fill="#2d1c62"/>
<rect x="7" y="45" width="1" height="1" fill="#2e1b64"/>
<rect x="8" y="45" width="1" height="1" fill="#1b0b4f"/>
<rect x="9" y="45" width="4" height="1" fill="#2d1c62"/>
<rect x="13" y="45" width="1" height="1" fill="#2d1c61"/>
<rect x="14" y="45" width="1" height="1" fill="#2b1a60"/>
<rect x="15" y="45" width="1" height="1" fill="#2b1a5e"/>
<rect x="16" y="45" width="1" height="1" fill="#2b1a61"/>
<rect x="17" y="45" width="1" height="1" fill="#3a2477"/>
<rect x="18" y="45" width="1" height="1" fill="#2c1d60"/>
<rect x="19" y="45" width="1" height="1" fill="#1f114f"/>
<rect x="20" y="45" width="1" height="1" fill="#2f1e64"/>
<rect x="0" y="46" width="1" height="1" fill="#261f6c"/>
<rect x="1" y="46" width="1" height="1" fill="#252762"/>
<rect x="2" y="46" width="1" height="1" fill="#180f4b"/>
<rect x="3" y="46" width="1" height="1" fill="#180a49"/>
<rect x="4" y="46" width="1" height="1" fill="#311f6c"/>
<rect x="5" y="46" width="1" height="1" fill="#392377"/>
<rect x="6" y="46" width="1" height="1" fill="#2d1c62"/>
<rect x="7" y="46" width="1" height="1" fill="#271557"/>
<rect x="8" y="46" width="1" height="1" fill="#2d1e62"/>
<rect x="9" y="46" width="4" height="1" fill="#2d1c62"/>
<rect x="13" y="46" width="1" height="1" fill="#2d1b63"/>
<rect x="14" y="46" width="1" height="1" fill="#2c1b61"/>
<rect x="15" y="46" width="1" height="1" fill="#1b0a4f"/>
<rect x="16" y="46" width="1" height="1" fill="#2b1a62"/>
<rect x="17" y="46" width="1" height="1" fill="#392374"/>
<rect x="18" y="46" width="1" height="1" fill="#2b1c61"/>
<rect x="19" y="46" width="1" height="1" fill="#1f104f"/>
<rect x="20" y="46" width="1" height="1" fill="#2d1b65"/>
<rect x="21" y="46" width="1" height="1" fill="#838288"/>
<rect x="0" y="47" width="1" height="1" fill="#2a1d64"/>
<rect x="1" y="47" width="1" height="1" fill="#291959"/>
<rect x="2" y="47" width="1" height="1" fill="#0e0537"/>
<rect x="3" y="47" width="1" height="1" fill="#2d1d5e"/>
<rect x="4" y="47" width="1" height="1" fill="#452e8a"/>
<rect x="5" y="47" width="1" height="1" fill="#2d1c63"/>
<rect x="6" y="47" width="1" height="1" fill="#2e1a61"/>
<rect x="7" y="47" width="1" height="1" fill="#140548"/>
<rect x="8" y="47" width="1" height="1" fill="#301b62"/>
<rect x="9" y="47" width="1" height="1" fill="#2e1d63"/>
<rect x="10" y="47" width="1" height="1" fill="#2c1c62"/>
<rect x="11" y="47" width="1" height="1" fill="#2c1d62"/>
<rect x="12" y="47" width="1" height="1" fill="#2d1c60"/>
<rect x="13" y="47" width="1" height="1" fill="#2c1a65"/>
<rect x="14" y="47" width="1" height="1" fill="#2c1b60"/>
<rect x="15" y="47" width="1" height="1" fill="#160749"/>
<rect x="16" y="47" width="1" height="1" fill="#2c1b62"/>
<rect x="17" y="47" width="1" height="1" fill="#311d6c"/>
<rect x="18" y="47" width="1" height="1" fill="#2d1c64"/>
<rect x="19" y="47" width="1" height="1" fill="#140548"/>
<rect x="20" y="47" width="1" height="1" fill="#2d1c63"/>
<rect x="21" y="47" width="1" height="1" fill="#060416"/>
<rect x="0" y="48" width="1" height="1" fill="#140444"/>
<rect x="1" y="48" width="1" height="1" fill="#110442"/>
<rect x="2" y="48" width="1" height="1" fill="#2c1d61"/>
<rect x="3" y="48" width="1" height="1" fill="#362070"/>
<rect x="4" y="48" width="1" height="1" fill="#2a1864"/>
<rect x="5" y="48" width="1" height="1" fill="#2c1b61"/>
<rect x="6" y="48" width="1" height="1" fill="#2e1b64"/>
<rect x="7" y="48" width="1" height="1" fill="#1d0c52"/>
<rect x="8" y="48" width="1" height="1" fill="#301b63"/>
<rect x="9" y="48" width="1" height="1" fill="#2f1c62"/>
<rect x="10" y="48" width="1" height="1" fill="#2c1c62"/>
<rect x="11" y="48" width="1" height="1" fill="#2d1c62"/>
<rect x="12" y="48" width="1" height="1" fill="#2d1c5e"/>
<rect x="13" y="48" width="1" height="1" fill="#2c1b61"/>
<rect x="14" y="48" width="1" height="1" fill="#2e1d63"/>
<rect x="15" y="48" width="1" height="1" fill="#150646"/>
<rect x="16" y="48" width="1" height="1" fill="#2b1c5d"/>
<rect x="17" y="48" width="1" height="1" fill="#2b1a63"/>
<rect x="18" y="48" width="1" height="1" fill="#301b69"/>
<rect x="19" y="48" width="1" height="1" fill="#150545"/>
<rect x="20" y="48" width="1" height="1" fill="#2c1c60"/>
<rect x="21" y="48" width="1" height="1" fill="#281b51"/>
<rect x="0" y="49" width="1" height="1" fill="#0e0337"/>
<rect x="1" y="49" width="1" height="1" fill="#291b53"/>
<rect x="2" y="49" width="1" height="1" fill="#3a297e"/>
<rect x="3" y="49" width="1" height="1" fill="#434296"/>
<rect x="4" y="49" width="1" height="1" fill="#2d1d5e"/>
<rect x="5" y="49" width="1" height="1" fill="#2c1b61"/>
<rect x="6" y="49" width="1" height="1" fill="#110544"/>
<rect x="7" y="49" width="1" height="1" fill="#311b63"/>
<rect x="8" y="49" width="1" height="1" fill="#2d1c62"/>
<rect x="9" y="49" width="1" height="1" fill="#2e1b62"/>
<rect x="10" y="49" width="1" height="1" fill="#2c1c62"/>
<rect x="11" y="49" width="1" height="1" fill="#2d1c62"/>
<rect x="12" y="49" width="1" height="1" fill="#2d1c60"/>
<rect x="13" y="49" width="1" height="1" fill="#2d1b63"/>
<rect x="14" y="49" width="1" height="1" fill="#2d1c62"/>
<rect x="15" y="49" width="1" height="1" fill="#140640"/>
<rect x="16" y="49" width="1" height="1" fill="#2b1b5f"/>
<rect x="17" y="49" width="1" height="1" fill="#2c1c61"/>
<rect x="18" y="49" width="1" height="1" fill="#362072"/>
<rect x="19" y="49" width="1" height="1" fill="#29195a"/>
<rect x="20" y="49" width="1" height="1" fill="#190a4b"/>
<rect x="21" y="49" width="1" height="1" fill="#2a1966"/>
<rect x="0" y="50" width="1" height="1" fill="#0b0520"/>
<rect x="1" y="50" width="1" height="1" fill="#282063"/>
<rect x="2" y="50" width="1" height="1" fill="#51a3ce"/>
<rect x="3" y="50" width="1" height="1" fill="#235a8f"/>
<rect x="4" y="50" width="1" height="1" fill="#2e1a61"/>
<rect x="5" y="50" width="1" height="1" fill="#241455"/>
<rect x="6" y="50" width="1" height="1" fill="#1c0c4e"/>
<rect x="7" y="50" width="1" height="1" fill="#301c63"/>
<rect x="8" y="50" width="3" height="1" fill="#2d1c62"/>
<rect x="11" y="50" width="1" height="1" fill="#2c1b61"/>
<rect x="12" y="50" width="2" height="1" fill="#2d1c61"/>
<rect x="14" y="50" width="1" height="1" fill="#2d1c62"/>
<rect x="15" y="50" width="1" height="1" fill="#140642"/>
<rect x="16" y="50" width="1" height="1" fill="#2b1c5f"/>
<rect x="17" y="50" width="1" height="1" fill="#2c1b63"/>
<rect x="18" y="50" width="1" height="1" fill="#3f2685"/>
<rect x="19" y="50" width="1" height="1" fill="#2b1c5f"/>
<rect x="20" y="50" width="1" height="1" fill="#160845"/>
<rect x="21" y="50" width="1" height="1" fill="#2d1965"/>
<rect x="22" y="50" width="1" height="1" fill="#020a25"/>
<rect x="0" y="51" width="1" height="1" fill="#204a82"/>
<rect x="1" y="51" width="1" height="1" fill="#242c71"/>
<rect x="2" y="51" width="1" height="1" fill="#2f1c64"/>
<rect x="3" y="51" width="1" height="1" fill="#1f5585"/>
<rect x="4" y="51" width="1" height="1" fill="#2e1a61"/>
<rect x="5" y="51" width="1" height="1" fill="#110545"/>
<rect x="6" y="51" width="1" height="1" fill="#2d1c60"/>
<rect x="7" y="51" width="1" height="1" fill="#2a1d62"/>
<rect x="8" y="51" width="1" height="1" fill="#2d1d65"/>
<rect x="9" y="51" width="1" height="1" fill="#2e1b62"/>
<rect x="10" y="51" width="1" height="1" fill="#2e1b61"/>
<rect x="11" y="51" width="1" height="1" fill="#2d1c62"/>
<rect x="12" y="51" width="1" height="1" fill="#362379"/>
<rect x="13" y="51" width="1" height="1" fill="#2e1d64"/>
<rect x="14" y="51" width="1" height="1" fill="#2d1c62"/>
<rect x="15" y="51" width="1" height="1" fill="#120643"/>
<rect x="16" y="51" width="1" height="1" fill="#18074b"/>
<rect x="17" y="51" width="1" height="1" fill="#2d1a63"/>
<rect x="18" y="51" width="1" height="1" fill="#2f1b6d"/>
<rect x="19" y="51" width="1" height="1" fill="#2c1b60"/>
<rect x="20" y="51" width="1" height="1" fill="#140844"/>
<rect x="21" y="51" width="1" height="1" fill="#0d104c"/>
<rect x="22" y="51" width="1" height="1" fill="#221755"/>
<rect x="0" y="52" width="1" height="1" fill="#33709e"/>
<rect x="1" y="52" width="1" height="1" fill="#2e1a63"/>
<rect x="2" y="52" width="1" height="1" fill="#2c1b61"/>
<rect x="3" y="52" width="1" height="1" fill="#3bbad0"/>
<rect x="4" y="52" width="1" height="1" fill="#130746"/>
<rect x="5" y="52" width="1" height="1" fill="#170949"/>
<rect x="6" y="52" width="1" height="1" fill="#2f1c62"/>
<rect x="7" y="52" width="1" height="1" fill="#2b1c61"/>
<rect x="8" y="52" width="1" height="1" fill="#65dff6"/>
<rect x="9" y="52" width="1" height="1" fill="#2d1d65"/>
<rect x="10" y="52" width="1" height="1" fill="#2f1c63"/>
<rect x="11" y="52" width="1" height="1" fill="#2e1d63"/>
<rect x="12" y="52" width="1" height="1" fill="#382576"/>
<rect x="13" y="52" width="1" height="1" fill="#2e1c64"/>
<rect x="14" y="52" width="1" height="1" fill="#2e1d63"/>
<rect x="15" y="52" width="1" height="1" fill="#100949"/>
<rect x="16" y="52" width="1" height="1" fill="#4f92bd"/>
<rect x="17" y="52" width="1" height="1" fill="#291b61"/>
<rect x="18" y="52" width="1" height="1" fill="#2b185f"/>
<rect x="19" y="52" width="1" height="1" fill="#3980af"/>
<rect x="20" y="52" width="1" height="1" fill="#130a3e"/>
<rect x="21" y="52" width="1" height="1" fill="#377799"/>
<rect x="22" y="52" width="1" height="1" fill="#231958"/>
<rect x="23" y="52" width="1" height="1" fill="#2c2932"/>
<rect x="0" y="53" width="1" height="1" fill="#40cce1"/>
<rect x="1" y="53" width="1" height="1" fill="#142664"/>
<rect x="2" y="53" width="1" height="1" fill="#2b1b5e"/>
<rect x="3" y="53" width="1" height="1" fill="#150841"/>
<rect x="4" y="53" width="1" height="1" fill="#120443"/>
<rect x="5" y="53" width="1" height="1" fill="#28246e"/>
<rect x="6" y="53" width="1" height="1" fill="#224980"/>
<rect x="7" y="53" width="1" height="1" fill="#254d7f"/>
<rect x="8" y="53" width="1" height="1" fill="#2c1b61"/>
<rect x="9" y="53" width="1" height="1" fill="#2d1c64"/>
<rect x="10" y="53" width="1" height="1" fill="#2f4e86"/>
<rect x="11" y="53" width="1" height="1" fill="#2a1e63"/>
<rect x="12" y="53" width="1" height="1" fill="#382578"/>
<rect x="13" y="53" width="1" height="1" fill="#2d1d61"/>
<rect x="14" y="53" width="1" height="1" fill="#2e1c67"/>
<rect x="15" y="53" width="1" height="1" fill="#130648"/>
<rect x="16" y="53" width="1" height="1" fill="#080f47"/>
<rect x="17" y="53" width="1" height="1" fill="#2d185f"/>
<rect x="18" y="53" width="1" height="1" fill="#2b1d62"/>
<rect x="19" y="53" width="1" height="1" fill="#2a206c"/>
<rect x="20" y="53" width="1" height="1" fill="#1e235d"/>
<rect x="21" y="53" width="1" height="1" fill="#060c3f"/>
<rect x="22" y="53" width="1" height="1" fill="#4596c1"/>
<rect x="23" y="53" width="1" height="1" fill="#060124"/>
<rect x="0" y="54" width="1" height="1" fill="#2e1a61"/>
<rect x="1" y="54" width="1" height="1" fill="#301b63"/>
<rect x="2" y="54" width="1" height="1" fill="#1e0f4f"/>
<rect x="3" y="54" width="1" height="1" fill="#120743"/>
<rect x="4" y="54" width="1" height="1" fill="#140f40"/>
<rect x="5" y="54" width="1" height="1" fill="#234981"/>
<rect x="6" y="54" width="1" height="1" fill="#2d1d66"/>
<rect x="7" y="54" width="1" height="1" fill="#336391"/>
<rect x="8" y="54" width="1" height="1" fill="#2a1d62"/>
<rect x="9" y="54" width="1" height="1" fill="#2d1c62"/>
<rect x="10" y="54" width="1" height="1" fill="#2f1d65"/>
<rect x="11" y="54" width="1" height="1" fill="#2f1e63"/>
<rect x="12" y="54" width="1" height="1" fill="#302266"/>
<rect x="13" y="54" width="1" height="1" fill="#231c5b"/>
<rect x="14" y="54" width="1" height="1" fill="#2d9fc2"/>
<rect x="15" y="54" width="1" height="1" fill="#15074b"/>
<rect x="16" y="54" width="1" height="1" fill="#130743"/>
<rect x="17" y="54" width="1" height="1" fill="#40abc3"/>
<rect x="18" y="54" width="1" height="1" fill="#281f66"/>
<rect x="19" y="54" width="1" height="1" fill="#2d1e65"/>
<rect x="20" y="54" width="1" height="1" fill="#2d1c61"/>
<rect x="21" y="54" width="1" height="1" fill="#0f0736"/>
<rect x="22" y="54" width="1" height="1" fill="#170943"/>
<rect x="23" y="54" width="1" height="1" fill="#271859"/>
<rect x="0" y="55" width="1" height="1" fill="#2c185d"/>
<rect x="1" y="55" width="1" height="1" fill="#2d1c63"/>
<rect x="2" y="55" width="1" height="1" fill="#130747"/>
<rect x="3" y="55" width="1" height="1" fill="#12083c"/>
<rect x="4" y="55" width="1" height="1" fill="#2c1c64"/>
<rect x="5" y="55" width="1" height="1" fill="#2f1c63"/>
<rect x="6" y="55" width="1" height="1" fill="#301d66"/>
<rect x="7" y="55" width="1" height="1" fill="#22427d"/>
<rect x="8" y="55" width="1" height="1" fill="#2d1c61"/>
<rect x="9" y="55" width="2" height="1" fill="#2e1d63"/>
<rect x="11" y="55" width="1" height="1" fill="#2f1d68"/>
<rect x="12" y="55" width="1" height="1" fill="#2f1c60"/>
<rect x="13" y="55" width="1" height="1" fill="#3b98b8"/>
<rect x="14" y="55" width="1" height="1" fill="#2d1d62"/>
<rect x="15" y="55" width="1" height="1" fill="#140646"/>
<rect x="16" y="55" width="1" height="1" fill="#160747"/>
<rect x="17" y="55" width="1" height="1" fill="#0b154f"/>
<rect x="18" y="55" width="1" height="1" fill="#231e63"/>
<rect x="19" y="55" width="1" height="1" fill="#365b91"/>
<rect x="20" y="55" width="1" height="1" fill="#1c4574"/>
<rect x="21" y="55" width="1" height="1" fill="#131042"/>
<rect x="22" y="55" width="1" height="1" fill="#150842"/>
<rect x="23" y="55" width="1" height="1" fill="#1d0f4a"/>
<rect x="0" y="56" width="1" height="1" fill="#272e6c"/>
<rect x="1" y="56" width="1" height="1" fill="#140947"/>
<rect x="2" y="56" width="1" height="1" fill="#140749"/>
<rect x="3" y="56" width="1" height="1" fill="#1d1749"/>
<rect x="4" y="56" width="1" height="1" fill="#3fa9c6"/>
<rect x="5" y="56" width="1" height="1" fill="#301a62"/>
<rect x="6" y="56" width="1" height="1" fill="#2e1d64"/>
<rect x="7" y="56" width="1" height="1" fill="#2f1d65"/>
<rect x="8" y="56" width="1" height="1" fill="#276795"/>
<rect x="9" y="56" width="1" height="1" fill="#281e62"/>
<rect x="10" y="56" width="1" height="1" fill="#12356b"/>
<rect x="11" y="56" width="1" height="1" fill="#43b1d4"/>
<rect x="12" y="56" width="1" height="1" fill="#44b8d7"/>
<rect x="13" y="56" width="1" height="1" fill="#262d6d"/>
<rect x="14" y="56" width="1" height="1" fill="#291d62"/>
<rect x="15" y="56" width="1" height="1" fill="#150744"/>
<rect x="16" y="56" width="1" height="1" fill="#140847"/>
<rect x="17" y="56" width="1" height="1" fill="#110843"/>
<rect x="18" y="56" width="1" height="1" fill="#1b1e5e"/>
<rect x="19" y="56" width="1" height="1" fill="#1a2561"/>
<rect x="20" y="56" width="1" height="1" fill="#192966"/>
<rect x="21" y="56" width="1" height="1" fill="#2c1d5f"/>
<rect x="22" y="56" width="1" height="1" fill="#110a36"/>
<rect x="23" y="56" width="1" height="1" fill="#1e4471"/>
<rect x="0" y="57" width="1" height="1" fill="#17094a"/>
<rect x="1" y="57" width="1" height="1" fill="#204c76"/>
<rect x="2" y="57" width="1" height="1" fill="#071d46"/>
<rect x="3" y="57" width="1" height="1" fill="#2e1b63"/>
<rect x="4" y="57" width="1" height="1" fill="#2e1d63"/>
<rect x="5" y="57" width="2" height="1" fill="#2d1c62"/>
<rect x="7" y="57" width="1" height="1" fill="#2f1c63"/>
<rect x="8" y="57" width="1" height="1" fill="#276694"/>
<rect x="9" y="57" width="1" height="1" fill="#242164"/>
<rect x="10" y="57" width="1" height="1" fill="#2d1b62"/>
<rect x="11" y="57" width="1" height="1" fill="#301b63"/>
<rect x="12" y="57" width="1" height="1" fill="#31719f"/>
<rect x="13" y="57" width="1" height="1" fill="#2d1e66"/>
<rect x="14" y="57" width="1" height="1" fill="#2a1e62"/>
<rect x="15" y="57" width="1" height="1" fill="#140644"/>
<rect x="16" y="57" width="1" height="1" fill="#180645"/>
<rect x="17" y="57" width="1" height="1" fill="#18094a"/>
<rect x="18" y="57" width="1" height="1" fill="#43afd0"/>
<rect x="19" y="57" width="1" height="1" fill="#2a1a5b"/>
<rect x="20" y="57" width="1" height="1" fill="#2d1c62"/>
<rect x="21" y="57" width="1" height="1" fill="#2d1e64"/>
<rect x="22" y="57" width="1" height="1" fill="#0f0a3b"/>
<rect x="23" y="57" width="1" height="1" fill="#1b0c47"/>
<rect x="0" y="58" width="1" height="1" fill="#0f1342"/>
<rect x="1" y="58" width="1" height="1" fill="#326c8c"/>
<rect x="2" y="58" width="1" height="1" fill="#0d0637"/>
<rect x="3" y="58" width="1" height="1" fill="#448cb7"/>
<rect x="4" y="58" width="1" height="1" fill="#2f1e64"/>
<rect x="5" y="58" width="2" height="1" fill="#2e1d63"/>
<rect x="7" y="58" width="1" height="1" fill="#2f1c63"/>
<rect x="8" y="58" width="1" height="1" fill="#2b4a84"/>
<rect x="9" y="58" width="1" height="1" fill="#321a66"/>
<rect x="10" y="58" width="1" height="1" fill="#2c1e64"/>
<rect x="11" y="58" width="1" height="1" fill="#276791"/>
<rect x="12" y="58" width="1" height="1" fill="#261e62"/>
<rect x="13" y="58" width="1" height="1" fill="#2a2066"/>
<rect x="14" y="58" width="1" height="1" fill="#2e1e66"/>
<rect x="15" y="58" width="1" height="1" fill="#160846"/>
<rect x="16" y="58" width="1" height="1" fill="#160745"/>
<rect x="17" y="58" width="1" height="1" fill="#140a49"/>
<rect x="18" y="58" width="1" height="1" fill="#22145a"/>
<rect x="19" y="58" width="1" height="1" fill="#2f1c61"/>
<rect x="20" y="58" width="1" height="1" fill="#2e1d63"/>
<rect x="21" y="58" width="1" height="1" fill="#2e1d62"/>
<rect x="22" y="58" width="1" height="1" fill="#4da7ca"/>
<rect x="23" y="58" width="1" height="1" fill="#111733"/>
<rect x="1" y="59" width="1" height="1" fill="#302d36"/>
<rect x="2" y="59" width="1" height="1" fill="#3e85ac"/>
<rect x="3" y="59" width="1" height="1" fill="#2d1b67"/>
<rect x="4" y="59" width="1" height="1" fill="#23608e"/>
<rect x="5" y="59" width="1" height="1" fill="#2f1c63"/>
<rect x="6" y="59" width="1" height="1" fill="#2c1e63"/>
<rect x="7" y="59" width="1" height="1" fill="#2a1e64"/>
<rect x="8" y="59" width="1" height="1" fill="#213470"/>
<rect x="9" y="59" width="1" height="1" fill="#2d6f9b"/>
<rect x="10" y="59" width="1" height="1" fill="#2e5288"/>
<rect x="11" y="59" width="1" height="1" fill="#2e1c68"/>
<rect x="12" y="59" width="1" height="1" fill="#2c1f62"/>
<rect x="13" y="59" width="1" height="1" fill="#311c64"/>
<rect x="14" y="59" width="1" height="1" fill="#20276a"/>
<rect x="15" y="59" width="1" height="1" fill="#234f7a"/>
<rect x="16" y="59" width="1" height="1" fill="#4589aa"/>
<rect x="17" y="59" width="1" height="1" fill="#4a89ae"/>
<rect x="18" y="59" width="1" height="1" fill="#4688b2"/>
<rect x="19" y="59" width="1" height="1" fill="#2e6294"/>
<rect x="20" y="59" width="1" height="1" fill="#296291"/>
<rect x="21" y="59" width="1" height="1" fill="#27588a"/>
<rect x="22" y="59" width="1" height="1" fill="#2d1965"/>
<rect x="23" y="59" width="1" height="1" fill="#000823"/>
<rect x="2" y="60" width="1" height="1" fill="#170c3a"/>
<rect x="3" y="60" width="1" height="1" fill="#55a2ca"/>
<rect x="4" y="60" width="1" height="1" fill="#2b1a5f"/>
<rect x="5" y="60" width="1" height="1" fill="#3b70a2"/>
<rect x="6" y="60" width="1" height="1" fill="#418bb6"/>
<rect x="7" y="60" width="1" height="1" fill="#2a2167"/>
<rect x="8" y="60" width="1" height="1" fill="#2c1b62"/>
<rect x="9" y="60" width="1" height="1" fill="#2e1a61"/>
<rect x="10" y="60" width="1" height="1" fill="#321a62"/>
<rect x="11" y="60" width="1" height="1" fill="#242466"/>
<rect x="12" y="60" width="1" height="1" fill="#3386a7"/>
<rect x="13" y="60" width="1" height="1" fill="#182663"/>
<rect x="14" y="60" width="1" height="1" fill="#2a1c63"/>
<rect x="15" y="60" width="1" height="1" fill="#04104a"/>
<rect x="16" y="60" width="1" height="1" fill="#3582a1"/>
<rect x="17" y="60" width="1" height="1" fill="#347896"/>
<rect x="18" y="60" width="1" height="1" fill="#347795"/>
<rect x="19" y="60" width="1" height="1" fill="#231f60"/>
<rect x="20" y="60" width="1" height="1" fill="#202061"/>
<rect x="21" y="60" width="1" height="1" fill="#257ea0"/>
<rect x="22" y="60" width="1" height="1" fill="#1c2965"/>
<rect x="23" y="60" width="1" height="1" fill="#2d2c31"/>
<rect x="3" y="61" width="1" height="1" fill="#130c31"/>
<rect x="4" y="61" width="1" height="1" fill="#2b5a8c"/>
<rect x="5" y="61" width="1" height="1" fill="#2e71a0"/>
<rect x="6" y="61" width="1" height="1" fill="#301d68"/>
<rect x="7" y="61" width="1" height="1" fill="#231f62"/>
<rect x="8" y="61" width="1" height="1" fill="#1f225f"/>
<rect x="9" y="61" width="1" height="1" fill="#1f2261"/>
<rect x="10" y="61" width="1" height="1" fill="#1e2262"/>
<rect x="11" y="61" width="1" height="1" fill="#2c2163"/>
<rect x="12" y="61" width="1" height="1" fill="#222266"/>
<rect x="13" y="61" width="1" height="1" fill="#3d8db4"/>
<rect x="14" y="61" width="1" height="1" fill="#1a255a"/>
<rect x="15" y="61" width="1" height="1" fill="#120b3a"/>
<rect x="16" y="61" width="1" height="1" fill="#08051b"/>
<rect x="17" y="61" width="1" height="1" fill="#0d061e"/>
<rect x="18" y="61" width="1" height="1" fill="#080417"/>
<rect x="19" y="61" width="1" height="1" fill="#1d1742"/>
<rect x="20" y="61" width="1" height="1" fill="#21164b"/>
<rect x="21" y="61" width="1" height="1" fill="#020317"/>
<rect x="4" y="62" width="1" height="1" fill="#959694"/>
<rect x="5" y="62" width="1" height="1" fill="#0c0523"/>
<rect x="6" y="62" width="1" height="1" fill="#241a52"/>
<rect x="7" y="62" width="1" height="1" fill="#245986"/>
<rect x="8" y="62" width="1" height="1" fill="#23558b"/>
<rect x="9" y="62" width="1" height="1" fill="#22548b"/>
<rect x="10" y="62" width="1" height="1" fill="#21598f"/>
<rect x="11" y="62" width="1" height="1" fill="#2a1e60"/>
<rect x="12" y="62" width="1" height="1" fill="#1a113c"/>
<rect x="13" y="62" width="1" height="1" fill="#57575b"/>
<rect x="15" y="62" width="1" height="1" fill="#130833"/>
<rect x="16" y="62" width="1" height="1" fill="#050016"/>
<rect x="17" y="62" width="1" height="1" fill="#0e072f"/>
<rect x="18" y="62" width="1" height="1" fill="#1f0d34"/>
<rect x="19" y="62" width="1" height="1" fill="#1a0b30"/>
<rect x="20" y="62" width="1" height="1" fill="#1c0c34"/>
<rect x="15" y="63" width="1" height="1" fill="#06031c"/>
<rect x="16" y="63" width="1" height="1" fill="#020107"/>
</svg>`
  },
  slayer: {
    id: "slayer",
    name: "Dragon Slayer",
    price: 35,
    svg: `<svg viewBox="0 0 22 64" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
<rect x="9" y="0" width="1" height="1" fill="#302c2e"/>
<rect x="17" y="0" width="1" height="1" fill="#766653"/>
<rect x="9" y="1" width="1" height="1" fill="#dcc986"/>
<rect x="16" y="1" width="1" height="1" fill="#b5a56e"/>
<rect x="17" y="1" width="1" height="1" fill="#676263"/>
<rect x="8" y="2" width="1" height="1" fill="#625c61"/>
<rect x="9" y="2" width="1" height="1" fill="#a08747"/>
<rect x="16" y="2" width="1" height="1" fill="#dbc788"/>
<rect x="17" y="2" width="1" height="1" fill="#261a12"/>
<rect x="8" y="3" width="1" height="1" fill="#cbb565"/>
<rect x="9" y="3" width="1" height="1" fill="#090103"/>
<rect x="16" y="3" width="1" height="1" fill="#050001"/>
<rect x="17" y="3" width="1" height="1" fill="#b78a3d"/>
<rect x="7" y="4" width="1" height="1" fill="#140806"/>
<rect x="8" y="4" width="1" height="1" fill="#c1a653"/>
<rect x="9" y="4" width="1" height="1" fill="#75747b"/>
<rect x="11" y="4" width="1" height="1" fill="#949699"/>
<rect x="12" y="4" width="1" height="1" fill="#e1c96e"/>
<rect x="13" y="4" width="1" height="1" fill="#8c6a3d"/>
<rect x="14" y="4" width="1" height="1" fill="#909092"/>
<rect x="16" y="4" width="1" height="1" fill="#969599"/>
<rect x="17" y="4" width="1" height="1" fill="#cfac4b"/>
<rect x="18" y="4" width="1" height="1" fill="#463528"/>
<rect x="21" y="4" width="1" height="1" fill="#07090f"/>
<rect x="7" y="5" width="1" height="1" fill="#563d2f"/>
<rect x="8" y="5" width="1" height="1" fill="#c8ac59"/>
<rect x="9" y="5" width="1" height="1" fill="#261b13"/>
<rect x="10" y="5" width="1" height="1" fill="#0a0c0e"/>
<rect x="11" y="5" width="1" height="1" fill="#61614d"/>
<rect x="12" y="5" width="1" height="1" fill="#836039"/>
<rect x="13" y="5" width="1" height="1" fill="#bbc7d1"/>
<rect x="14" y="5" width="1" height="1" fill="#738595"/>
<rect x="15" y="5" width="1" height="1" fill="#050712"/>
<rect x="16" y="5" width="1" height="1" fill="#332415"/>
<rect x="17" y="5" width="1" height="1" fill="#b58e3b"/>
<rect x="18" y="5" width="1" height="1" fill="#674e35"/>
<rect x="21" y="5" width="1" height="1" fill="#301c18"/>
<rect x="7" y="6" width="1" height="1" fill="#1e1e20"/>
<rect x="8" y="6" width="1" height="1" fill="#543c35"/>
<rect x="9" y="6" width="1" height="1" fill="#d3c692"/>
<rect x="10" y="6" width="1" height="1" fill="#9eb2b5"/>
<rect x="11" y="6" width="1" height="1" fill="#b9ad71"/>
<rect x="12" y="6" width="1" height="1" fill="#373945"/>
<rect x="13" y="6" width="1" height="1" fill="#91a3af"/>
<rect x="14" y="6" width="1" height="1" fill="#61707e"/>
<rect x="15" y="6" width="1" height="1" fill="#271806"/>
<rect x="16" y="6" width="1" height="1" fill="#b69a56"/>
<rect x="17" y="6" width="1" height="1" fill="#6a4f33"/>
<rect x="18" y="6" width="1" height="1" fill="#17110f"/>
<rect x="20" y="6" width="1" height="1" fill="#89888b"/>
<rect x="21" y="6" width="1" height="1" fill="#5f3f3b"/>
<rect x="8" y="7" width="1" height="1" fill="#0f0805"/>
<rect x="9" y="7" width="1" height="1" fill="#2d1d1b"/>
<rect x="10" y="7" width="1" height="1" fill="#505e6b"/>
<rect x="11" y="7" width="1" height="1" fill="#ab9458"/>
<rect x="12" y="7" width="1" height="1" fill="#576573"/>
<rect x="13" y="7" width="1" height="1" fill="#748495"/>
<rect x="14" y="7" width="1" height="1" fill="#4d5c6f"/>
<rect x="15" y="7" width="1" height="1" fill="#604a35"/>
<rect x="16" y="7" width="1" height="1" fill="#4b3d34"/>
<rect x="17" y="7" width="1" height="1" fill="#5a493f"/>
<rect x="20" y="7" width="1" height="1" fill="#5c3f31"/>
<rect x="21" y="7" width="1" height="1" fill="#2c1d27"/>
<rect x="9" y="8" width="1" height="1" fill="#01010c"/>
<rect x="10" y="8" width="1" height="1" fill="#4d5a68"/>
<rect x="11" y="8" width="1" height="1" fill="#5b473b"/>
<rect x="12" y="8" width="1" height="1" fill="#4b5663"/>
<rect x="13" y="8" width="1" height="1" fill="#49596a"/>
<rect x="14" y="8" width="1" height="1" fill="#4a5c6d"/>
<rect x="15" y="8" width="1" height="1" fill="#211f30"/>
<rect x="16" y="8" width="1" height="1" fill="#030106"/>
<rect x="19" y="8" width="1" height="1" fill="#0b0204"/>
<rect x="20" y="8" width="1" height="1" fill="#56362e"/>
<rect x="9" y="9" width="1" height="1" fill="#020411"/>
<rect x="10" y="9" width="1" height="1" fill="#4e5b6b"/>
<rect x="11" y="9" width="1" height="1" fill="#4a5666"/>
<rect x="12" y="9" width="1" height="1" fill="#4e5865"/>
<rect x="13" y="9" width="1" height="1" fill="#4b5b6c"/>
<rect x="14" y="9" width="1" height="1" fill="#49596a"/>
<rect x="15" y="9" width="1" height="1" fill="#2f3b4f"/>
<rect x="16" y="9" width="1" height="1" fill="#080a13"/>
<rect x="19" y="9" width="1" height="1" fill="#492a2c"/>
<rect x="20" y="9" width="1" height="1" fill="#0e0a11"/>
<rect x="2" y="10" width="1" height="1" fill="#12121b"/>
<rect x="5" y="10" width="1" height="1" fill="#444447"/>
<rect x="9" y="10" width="1" height="1" fill="#00020b"/>
<rect x="10" y="10" width="1" height="1" fill="#283345"/>
<rect x="11" y="10" width="1" height="1" fill="#1f2e3e"/>
<rect x="12" y="10" width="1" height="1" fill="#1f2b42"/>
<rect x="13" y="10" width="1" height="1" fill="#455464"/>
<rect x="14" y="10" width="1" height="1" fill="#495768"/>
<rect x="15" y="10" width="1" height="1" fill="#2b394c"/>
<rect x="16" y="10" width="1" height="1" fill="#8e8b8f"/>
<rect x="18" y="10" width="1" height="1" fill="#4b2c25"/>
<rect x="19" y="10" width="1" height="1" fill="#2b1c29"/>
<rect x="2" y="11" width="1" height="1" fill="#9eb5c4"/>
<rect x="3" y="11" width="1" height="1" fill="#606164"/>
<rect x="5" y="11" width="1" height="1" fill="#90a0a7"/>
<rect x="6" y="11" width="1" height="1" fill="#2f3238"/>
<rect x="7" y="11" width="1" height="1" fill="#354052"/>
<rect x="8" y="11" width="1" height="1" fill="#1c2227"/>
<rect x="9" y="11" width="1" height="1" fill="#484d4a"/>
<rect x="10" y="11" width="1" height="1" fill="#a5975d"/>
<rect x="11" y="11" width="1" height="1" fill="#aca260"/>
<rect x="12" y="11" width="1" height="1" fill="#3a3b3e"/>
<rect x="13" y="11" width="1" height="1" fill="#bdc8d2"/>
<rect x="14" y="11" width="1" height="1" fill="#2e3442"/>
<rect x="15" y="11" width="1" height="1" fill="#2a3648"/>
<rect x="16" y="11" width="1" height="1" fill="#28323c"/>
<rect x="17" y="11" width="1" height="1" fill="#3f3d3d"/>
<rect x="18" y="11" width="1" height="1" fill="#5f4138"/>
<rect x="19" y="11" width="1" height="1" fill="#747b7d"/>
<rect x="20" y="11" width="1" height="1" fill="#21262f"/>
<rect x="2" y="12" width="1" height="1" fill="#49586b"/>
<rect x="3" y="12" width="1" height="1" fill="#c5d3dc"/>
<rect x="4" y="12" width="1" height="1" fill="#0e161f"/>
<rect x="5" y="12" width="1" height="1" fill="#7d8c9b"/>
<rect x="6" y="12" width="1" height="1" fill="#b5c3cf"/>
<rect x="7" y="12" width="1" height="1" fill="#00010e"/>
<rect x="8" y="12" width="1" height="1" fill="#050213"/>
<rect x="9" y="12" width="1" height="1" fill="#050209"/>
<rect x="10" y="12" width="1" height="1" fill="#030015"/>
<rect x="11" y="12" width="1" height="1" fill="#000118"/>
<rect x="12" y="12" width="1" height="1" fill="#12101c"/>
<rect x="13" y="12" width="1" height="1" fill="#95a2af"/>
<rect x="14" y="12" width="1" height="1" fill="#8495a0"/>
<rect x="15" y="12" width="1" height="1" fill="#464a56"/>
<rect x="16" y="12" width="1" height="1" fill="#323945"/>
<rect x="17" y="12" width="1" height="1" fill="#462b28"/>
<rect x="18" y="12" width="1" height="1" fill="#2b1c27"/>
<rect x="19" y="12" width="1" height="1" fill="#2a3343"/>
<rect x="20" y="12" width="1" height="1" fill="#8492a2"/>
<rect x="21" y="12" width="1" height="1" fill="#616b74"/>
<rect x="0" y="13" width="1" height="1" fill="#414245"/>
<rect x="2" y="13" width="1" height="1" fill="#373b46"/>
<rect x="3" y="13" width="1" height="1" fill="#6b8291"/>
<rect x="4" y="13" width="1" height="1" fill="#252d36"/>
<rect x="5" y="13" width="1" height="1" fill="#b9c6d3"/>
<rect x="6" y="13" width="1" height="1" fill="#9ba9b5"/>
<rect x="7" y="13" width="1" height="1" fill="#3c0520"/>
<rect x="8" y="13" width="1" height="1" fill="#5b0d21"/>
<rect x="9" y="13" width="1" height="1" fill="#501221"/>
<rect x="10" y="13" width="1" height="1" fill="#262d3a"/>
<rect x="11" y="13" width="1" height="1" fill="#323848"/>
<rect x="12" y="13" width="1" height="1" fill="#212332"/>
<rect x="13" y="13" width="1" height="1" fill="#0e1021"/>
<rect x="14" y="13" width="1" height="1" fill="#2c3240"/>
<rect x="15" y="13" width="1" height="1" fill="#8396a1"/>
<rect x="16" y="13" width="1" height="1" fill="#97a7b1"/>
<rect x="17" y="13" width="1" height="1" fill="#2b353d"/>
<rect x="18" y="13" width="1" height="1" fill="#29323e"/>
<rect x="19" y="13" width="1" height="1" fill="#dde8ee"/>
<rect x="20" y="13" width="1" height="1" fill="#464e59"/>
<rect x="21" y="13" width="1" height="1" fill="#9babb3"/>
<rect x="0" y="14" width="1" height="1" fill="#20232f"/>
<rect x="1" y="14" width="1" height="1" fill="#778089"/>
<rect x="2" y="14" width="1" height="1" fill="#141a27"/>
<rect x="3" y="14" width="1" height="1" fill="#1e273a"/>
<rect x="4" y="14" width="1" height="1" fill="#758d9c"/>
<rect x="5" y="14" width="1" height="1" fill="#657284"/>
<rect x="6" y="14" width="1" height="1" fill="#738593"/>
<rect x="7" y="14" width="1" height="1" fill="#450223"/>
<rect x="8" y="14" width="1" height="1" fill="#681726"/>
<rect x="9" y="14" width="1" height="1" fill="#881b2d"/>
<rect x="10" y="14" width="1" height="1" fill="#942226"/>
<rect x="11" y="14" width="1" height="1" fill="#8c2129"/>
<rect x="12" y="14" width="1" height="1" fill="#872325"/>
<rect x="13" y="14" width="1" height="1" fill="#fcfafc"/>
<rect x="14" y="14" width="1" height="1" fill="#8595a2"/>
<rect x="15" y="14" width="1" height="1" fill="#3b4250"/>
<rect x="16" y="14" width="1" height="1" fill="#505868"/>
<rect x="17" y="14" width="1" height="1" fill="#3c4456"/>
<rect x="18" y="14" width="1" height="1" fill="#232937"/>
<rect x="19" y="14" width="1" height="1" fill="#8f9fa7"/>
<rect x="20" y="14" width="1" height="1" fill="#7d8d9c"/>
<rect x="21" y="14" width="1" height="1" fill="#21293b"/>
<rect x="1" y="15" width="1" height="1" fill="#3d4b58"/>
<rect x="2" y="15" width="1" height="1" fill="#667d8b"/>
<rect x="3" y="15" width="1" height="1" fill="#9fb0ba"/>
<rect x="4" y="15" width="1" height="1" fill="#586a78"/>
<rect x="5" y="15" width="1" height="1" fill="#485966"/>
<rect x="6" y="15" width="1" height="1" fill="#748493"/>
<rect x="7" y="15" width="1" height="1" fill="#400829"/>
<rect x="8" y="15" width="1" height="1" fill="#7b1924"/>
<rect x="9" y="15" width="1" height="1" fill="#661425"/>
<rect x="10" y="15" width="1" height="1" fill="#450323"/>
<rect x="11" y="15" width="1" height="1" fill="#4d0022"/>
<rect x="12" y="15" width="1" height="1" fill="#343539"/>
<rect x="13" y="15" width="1" height="1" fill="#8698a6"/>
<rect x="14" y="15" width="1" height="1" fill="#838f9b"/>
<rect x="15" y="15" width="1" height="1" fill="#8899a2"/>
<rect x="16" y="15" width="1" height="1" fill="#394156"/>
<rect x="17" y="15" width="1" height="1" fill="#151a2d"/>
<rect x="18" y="15" width="1" height="1" fill="#3c4356"/>
<rect x="19" y="15" width="1" height="1" fill="#495161"/>
<rect x="20" y="15" width="1" height="1" fill="#646e79"/>
<rect x="21" y="15" width="1" height="1" fill="#7d8f9b"/>
<rect x="1" y="16" width="1" height="1" fill="#02020b"/>
<rect x="2" y="16" width="1" height="1" fill="#485868"/>
<rect x="3" y="16" width="1" height="1" fill="#4f5d6d"/>
<rect x="4" y="16" width="1" height="1" fill="#424e61"/>
<rect x="5" y="16" width="1" height="1" fill="#3d4e5d"/>
<rect x="6" y="16" width="1" height="1" fill="#5b6978"/>
<rect x="7" y="16" width="1" height="1" fill="#4d0f1f"/>
<rect x="8" y="16" width="1" height="1" fill="#330122"/>
<rect x="9" y="16" width="1" height="1" fill="#6c1126"/>
<rect x="10" y="16" width="1" height="1" fill="#90212c"/>
<rect x="11" y="16" width="1" height="1" fill="#611522"/>
<rect x="12" y="16" width="1" height="1" fill="#ecefef"/>
<rect x="13" y="16" width="1" height="1" fill="#8f9fb0"/>
<rect x="14" y="16" width="1" height="1" fill="#92a2af"/>
<rect x="15" y="16" width="1" height="1" fill="#343c4c"/>
<rect x="16" y="16" width="1" height="1" fill="#50596a"/>
<rect x="17" y="16" width="1" height="1" fill="#484f60"/>
<rect x="18" y="16" width="1" height="1" fill="#1f2131"/>
<rect x="19" y="16" width="1" height="1" fill="#424959"/>
<rect x="20" y="16" width="1" height="1" fill="#394255"/>
<rect x="21" y="16" width="1" height="1" fill="#191f2e"/>
<rect x="2" y="17" width="1" height="1" fill="#20273a"/>
<rect x="3" y="17" width="1" height="1" fill="#374051"/>
<rect x="4" y="17" width="1" height="1" fill="#3a4253"/>
<rect x="5" y="17" width="1" height="1" fill="#5f7080"/>
<rect x="6" y="17" width="1" height="1" fill="#02010a"/>
<rect x="7" y="17" width="1" height="1" fill="#440122"/>
<rect x="8" y="17" width="1" height="1" fill="#8f1e2a"/>
<rect x="9" y="17" width="1" height="1" fill="#3b0322"/>
<rect x="10" y="17" width="1" height="1" fill="#340320"/>
<rect x="11" y="17" width="1" height="1" fill="#bab9bb"/>
<rect x="12" y="17" width="1" height="1" fill="#95a5b4"/>
<rect x="13" y="17" width="1" height="1" fill="#121a28"/>
<rect x="14" y="17" width="1" height="1" fill="#535d6c"/>
<rect x="15" y="17" width="1" height="1" fill="#4f5466"/>
<rect x="16" y="17" width="1" height="1" fill="#494c5d"/>
<rect x="17" y="17" width="1" height="1" fill="#5f6374"/>
<rect x="18" y="17" width="1" height="1" fill="#0a0f20"/>
<rect x="19" y="17" width="1" height="1" fill="#343a4f"/>
<rect x="20" y="17" width="1" height="1" fill="#414a5e"/>
<rect x="21" y="17" width="1" height="1" fill="#687284"/>
<rect x="1" y="18" width="1" height="1" fill="#111118"/>
<rect x="2" y="18" width="1" height="1" fill="#475668"/>
<rect x="3" y="18" width="1" height="1" fill="#768796"/>
<rect x="4" y="18" width="1" height="1" fill="#4d5e6c"/>
<rect x="5" y="18" width="1" height="1" fill="#010310"/>
<rect x="6" y="18" width="1" height="1" fill="#4e032e"/>
<rect x="7" y="18" width="1" height="1" fill="#370528"/>
<rect x="8" y="18" width="1" height="1" fill="#560329"/>
<rect x="9" y="18" width="1" height="1" fill="#8d1f28"/>
<rect x="10" y="18" width="1" height="1" fill="#230509"/>
<rect x="11" y="18" width="1" height="1" fill="#a3b0ba"/>
<rect x="12" y="18" width="1" height="1" fill="#95a4b1"/>
<rect x="13" y="18" width="1" height="1" fill="#bdcad2"/>
<rect x="14" y="18" width="1" height="1" fill="#4f5467"/>
<rect x="15" y="18" width="1" height="1" fill="#4d5060"/>
<rect x="16" y="18" width="1" height="1" fill="#4e5162"/>
<rect x="17" y="18" width="1" height="1" fill="#686a79"/>
<rect x="18" y="18" width="1" height="1" fill="#464d5e"/>
<rect x="19" y="18" width="1" height="1" fill="#3a4256"/>
<rect x="20" y="18" width="1" height="1" fill="#3e4454"/>
<rect x="21" y="18" width="1" height="1" fill="#232f40"/>
<rect x="1" y="19" width="1" height="1" fill="#090f18"/>
<rect x="2" y="19" width="1" height="1" fill="#4f6270"/>
<rect x="3" y="19" width="1" height="1" fill="#0b0e18"/>
<rect x="4" y="19" width="1" height="1" fill="#03000e"/>
<rect x="5" y="19" width="1" height="1" fill="#410621"/>
<rect x="6" y="19" width="1" height="1" fill="#600c2b"/>
<rect x="7" y="19" width="1" height="1" fill="#580525"/>
<rect x="8" y="19" width="1" height="1" fill="#330421"/>
<rect x="9" y="19" width="1" height="1" fill="#3e0727"/>
<rect x="10" y="19" width="1" height="1" fill="#ececed"/>
<rect x="11" y="19" width="1" height="1" fill="#94a4b1"/>
<rect x="12" y="19" width="1" height="1" fill="#2e3748"/>
<rect x="13" y="19" width="1" height="1" fill="#4a5161"/>
<rect x="14" y="19" width="1" height="1" fill="#515465"/>
<rect x="15" y="19" width="1" height="1" fill="#525465"/>
<rect x="16" y="19" width="1" height="1" fill="#757988"/>
<rect x="17" y="19" width="1" height="1" fill="#24081b"/>
<rect x="18" y="19" width="1" height="1" fill="#151a2c"/>
<rect x="19" y="19" width="1" height="1" fill="#445163"/>
<rect x="20" y="19" width="1" height="1" fill="#475362"/>
<rect x="21" y="19" width="1" height="1" fill="#202833"/>
<rect x="1" y="20" width="1" height="1" fill="#909fa7"/>
<rect x="2" y="20" width="1" height="1" fill="#677a81"/>
<rect x="3" y="20" width="1" height="1" fill="#161e2e"/>
<rect x="4" y="20" width="1" height="1" fill="#0b050f"/>
<rect x="5" y="20" width="1" height="1" fill="#801d27"/>
<rect x="6" y="20" width="1" height="1" fill="#420120"/>
<rect x="7" y="20" width="1" height="1" fill="#8f202a"/>
<rect x="8" y="20" width="1" height="1" fill="#51052a"/>
<rect x="9" y="20" width="1" height="1" fill="#0b080c"/>
<rect x="10" y="20" width="1" height="1" fill="#c7e5e9"/>
<rect x="11" y="20" width="1" height="1" fill="#98a6b5"/>
<rect x="12" y="20" width="1" height="1" fill="#2c3546"/>
<rect x="13" y="20" width="1" height="1" fill="#4d5262"/>
<rect x="14" y="20" width="1" height="1" fill="#525466"/>
<rect x="15" y="20" width="1" height="1" fill="#5a5c6d"/>
<rect x="16" y="20" width="1" height="1" fill="#0b0714"/>
<rect x="17" y="20" width="1" height="1" fill="#4c012b"/>
<rect x="18" y="20" width="1" height="1" fill="#0c0914"/>
<rect x="19" y="20" width="1" height="1" fill="#03020d"/>
<rect x="20" y="20" width="1" height="1" fill="#282f3c"/>
<rect x="21" y="20" width="1" height="1" fill="#5b6978"/>
<rect x="1" y="21" width="1" height="1" fill="#08070c"/>
<rect x="2" y="21" width="1" height="1" fill="#2a262c"/>
<rect x="3" y="21" width="1" height="1" fill="#23232a"/>
<rect x="4" y="21" width="1" height="1" fill="#14000e"/>
<rect x="5" y="21" width="1" height="1" fill="#872025"/>
<rect x="6" y="21" width="1" height="1" fill="#370120"/>
<rect x="7" y="21" width="1" height="1" fill="#862225"/>
<rect x="8" y="21" width="1" height="1" fill="#5d122a"/>
<rect x="9" y="21" width="1" height="1" fill="#e5eff4"/>
<rect x="10" y="21" width="1" height="1" fill="#c7e6ee"/>
<rect x="11" y="21" width="1" height="1" fill="#9facbc"/>
<rect x="12" y="21" width="1" height="1" fill="#545669"/>
<rect x="13" y="21" width="1" height="1" fill="#505464"/>
<rect x="14" y="21" width="1" height="1" fill="#4d5464"/>
<rect x="15" y="21" width="1" height="1" fill="#7c8492"/>
<rect x="16" y="21" width="1" height="1" fill="#4b042b"/>
<rect x="17" y="21" width="1" height="1" fill="#7e232f"/>
<rect x="18" y="21" width="1" height="1" fill="#39191c"/>
<rect x="19" y="21" width="1" height="1" fill="#050610"/>
<rect x="20" y="21" width="1" height="1" fill="#5d6874"/>
<rect x="1" y="22" width="1" height="1" fill="#15191f"/>
<rect x="2" y="22" width="1" height="1" fill="#2c292c"/>
<rect x="3" y="22" width="1" height="1" fill="#3b3839"/>
<rect x="4" y="22" width="1" height="1" fill="#5a1924"/>
<rect x="5" y="22" width="1" height="1" fill="#8d1f27"/>
<rect x="6" y="22" width="1" height="1" fill="#470525"/>
<rect x="7" y="22" width="1" height="1" fill="#821f26"/>
<rect x="8" y="22" width="1" height="1" fill="#878587"/>
<rect x="9" y="22" width="1" height="1" fill="#bad6df"/>
<rect x="10" y="22" width="1" height="1" fill="#cce8ee"/>
<rect x="11" y="22" width="1" height="1" fill="#2d3446"/>
<rect x="12" y="22" width="1" height="1" fill="#505364"/>
<rect x="13" y="22" width="1" height="1" fill="#525566"/>
<rect x="14" y="22" width="1" height="1" fill="#696c7d"/>
<rect x="15" y="22" width="1" height="1" fill="#1b0011"/>
<rect x="16" y="22" width="1" height="1" fill="#480425"/>
<rect x="17" y="22" width="1" height="1" fill="#8b2128"/>
<rect x="18" y="22" width="1" height="1" fill="#000111"/>
<rect x="19" y="22" width="1" height="1" fill="#2d2c2f"/>
<rect x="20" y="22" width="1" height="1" fill="#3b3635"/>
<rect x="21" y="22" width="1" height="1" fill="#3e363a"/>
<rect x="0" y="23" width="1" height="1" fill="#1d2633"/>
<rect x="1" y="23" width="1" height="1" fill="#1f2432"/>
<rect x="2" y="23" width="1" height="1" fill="#7b919d"/>
<rect x="3" y="23" width="1" height="1" fill="#151723"/>
<rect x="4" y="23" width="1" height="1" fill="#86212d"/>
<rect x="5" y="23" width="1" height="1" fill="#86202d"/>
<rect x="6" y="23" width="1" height="1" fill="#5f0c28"/>
<rect x="7" y="23" width="1" height="1" fill="#380f15"/>
<rect x="8" y="23" width="1" height="1" fill="#c5dee4"/>
<rect x="9" y="23" width="1" height="1" fill="#b8d6de"/>
<rect x="10" y="23" width="1" height="1" fill="#c2d3d7"/>
<rect x="11" y="23" width="2" height="1" fill="#515264"/>
<rect x="13" y="23" width="1" height="1" fill="#525567"/>
<rect x="14" y="23" width="1" height="1" fill="#3c3a46"/>
<rect x="15" y="23" width="1" height="1" fill="#450328"/>
<rect x="16" y="23" width="1" height="1" fill="#5a0b25"/>
<rect x="17" y="23" width="1" height="1" fill="#871c28"/>
<rect x="18" y="23" width="1" height="1" fill="#000115"/>
<rect x="19" y="23" width="1" height="1" fill="#222127"/>
<rect x="20" y="23" width="1" height="1" fill="#48403c"/>
<rect x="21" y="23" width="1" height="1" fill="#141316"/>
<rect x="1" y="24" width="1" height="1" fill="#758593"/>
<rect x="2" y="24" width="1" height="1" fill="#2e3d4e"/>
<rect x="3" y="24" width="1" height="1" fill="#252932"/>
<rect x="4" y="24" width="1" height="1" fill="#831e26"/>
<rect x="5" y="24" width="1" height="1" fill="#5d0d2e"/>
<rect x="6" y="24" width="1" height="1" fill="#761d2c"/>
<rect x="7" y="24" width="1" height="1" fill="#ecf1f2"/>
<rect x="8" y="24" width="1" height="1" fill="#b5d3e0"/>
<rect x="9" y="24" width="1" height="1" fill="#b6d4e0"/>
<rect x="10" y="24" width="1" height="1" fill="#4b4f61"/>
<rect x="11" y="24" width="1" height="1" fill="#505163"/>
<rect x="12" y="24" width="1" height="1" fill="#525365"/>
<rect x="13" y="24" width="1" height="1" fill="#777b8e"/>
<rect x="14" y="24" width="1" height="1" fill="#45072c"/>
<rect x="15" y="24" width="1" height="1" fill="#4f0227"/>
<rect x="16" y="24" width="1" height="1" fill="#5e0c25"/>
<rect x="17" y="24" width="1" height="1" fill="#861d28"/>
<rect x="18" y="24" width="1" height="1" fill="#110d1d"/>
<rect x="19" y="24" width="1" height="1" fill="#0b0a1f"/>
<rect x="20" y="24" width="1" height="1" fill="#060712"/>
<rect x="21" y="24" width="1" height="1" fill="#566674"/>
<rect x="0" y="25" width="1" height="1" fill="#536373"/>
<rect x="1" y="25" width="1" height="1" fill="#536476"/>
<rect x="2" y="25" width="1" height="1" fill="#495a6b"/>
<rect x="3" y="25" width="1" height="1" fill="#220008"/>
<rect x="4" y="25" width="1" height="1" fill="#861e26"/>
<rect x="5" y="25" width="1" height="1" fill="#410329"/>
<rect x="6" y="25" width="1" height="1" fill="#4d4a4e"/>
<rect x="7" y="25" width="1" height="1" fill="#93a0ad"/>
<rect x="8" y="25" width="1" height="1" fill="#aac6d3"/>
<rect x="9" y="25" width="1" height="1" fill="#272f43"/>
<rect x="10" y="25" width="1" height="1" fill="#505164"/>
<rect x="11" y="25" width="1" height="1" fill="#525365"/>
<rect x="12" y="25" width="1" height="1" fill="#5d5e70"/>
<rect x="13" y="25" width="1" height="1" fill="#11000f"/>
<rect x="14" y="25" width="1" height="1" fill="#6c1123"/>
<rect x="15" y="25" width="1" height="1" fill="#4b0222"/>
<rect x="16" y="25" width="1" height="1" fill="#600d25"/>
<rect x="17" y="25" width="1" height="1" fill="#8a1d25"/>
<rect x="18" y="25" width="1" height="1" fill="#0b0b1b"/>
<rect x="19" y="25" width="1" height="1" fill="#00020a"/>
<rect x="20" y="25" width="1" height="1" fill="#505964"/>
<rect x="21" y="25" width="1" height="1" fill="#4e5b6d"/>
<rect x="0" y="26" width="1" height="1" fill="#283444"/>
<rect x="1" y="26" width="1" height="1" fill="#344456"/>
<rect x="2" y="26" width="1" height="1" fill="#2c3546"/>
<rect x="3" y="26" width="1" height="1" fill="#87212e"/>
<rect x="4" y="26" width="1" height="1" fill="#84202d"/>
<rect x="5" y="26" width="1" height="1" fill="#2d0519"/>
<rect x="6" y="26" width="1" height="1" fill="#cfdbe1"/>
<rect x="7" y="26" width="1" height="1" fill="#93a0ad"/>
<rect x="8" y="26" width="1" height="1" fill="#9daab9"/>
<rect x="9" y="26" width="1" height="1" fill="#525165"/>
<rect x="10" y="26" width="1" height="1" fill="#525363"/>
<rect x="11" y="26" width="1" height="1" fill="#535364"/>
<rect x="12" y="26" width="1" height="1" fill="#535864"/>
<rect x="13" y="26" width="1" height="1" fill="#4b0128"/>
<rect x="14" y="26" width="1" height="1" fill="#811c28"/>
<rect x="15" y="26" width="1" height="1" fill="#470323"/>
<rect x="16" y="26" width="1" height="1" fill="#630e26"/>
<rect x="17" y="26" width="1" height="1" fill="#891e2a"/>
<rect x="18" y="26" width="1" height="1" fill="#04020b"/>
<rect x="19" y="26" width="1" height="1" fill="#01020e"/>
<rect x="20" y="26" width="1" height="1" fill="#222937"/>
<rect x="21" y="26" width="1" height="1" fill="#4f5f6f"/>
<rect x="0" y="27" width="1" height="1" fill="#717b8b"/>
<rect x="1" y="27" width="1" height="1" fill="#465968"/>
<rect x="2" y="27" width="1" height="1" fill="#1d1622"/>
<rect x="3" y="27" width="1" height="1" fill="#872028"/>
<rect x="4" y="27" width="1" height="1" fill="#7e1f2f"/>
<rect x="5" y="27" width="1" height="1" fill="#c2c5c4"/>
<rect x="6" y="27" width="1" height="1" fill="#8e9bab"/>
<rect x="7" y="27" width="1" height="1" fill="#8f9ead"/>
<rect x="8" y="27" width="1" height="1" fill="#47485d"/>
<rect x="9" y="27" width="1" height="1" fill="#525462"/>
<rect x="10" y="27" width="1" height="1" fill="#515363"/>
<rect x="11" y="27" width="1" height="1" fill="#737787"/>
<rect x="12" y="27" width="1" height="1" fill="#29071d"/>
<rect x="13" y="27" width="1" height="1" fill="#4f0327"/>
<rect x="14" y="27" width="1" height="1" fill="#801a23"/>
<rect x="15" y="27" width="1" height="1" fill="#490423"/>
<rect x="16" y="27" width="1" height="1" fill="#6b0f26"/>
<rect x="17" y="27" width="1" height="1" fill="#851f2a"/>
<rect x="18" y="27" width="1" height="1" fill="#15030e"/>
<rect x="19" y="27" width="1" height="1" fill="#ceced1"/>
<rect x="20" y="27" width="1" height="1" fill="#0a0c1b"/>
<rect x="21" y="27" width="1" height="1" fill="#384456"/>
<rect x="0" y="28" width="1" height="1" fill="#51616f"/>
<rect x="1" y="28" width="1" height="1" fill="#303646"/>
<rect x="2" y="28" width="1" height="1" fill="#6a1826"/>
<rect x="3" y="28" width="1" height="1" fill="#881e28"/>
<rect x="4" y="28" width="1" height="1" fill="#0b0103"/>
<rect x="5" y="28" width="1" height="1" fill="#9ca8b3"/>
<rect x="6" y="28" width="1" height="1" fill="#8e9caa"/>
<rect x="7" y="28" width="1" height="1" fill="#2d3949"/>
<rect x="8" y="28" width="1" height="1" fill="#525461"/>
<rect x="9" y="28" width="1" height="1" fill="#535564"/>
<rect x="10" y="28" width="1" height="1" fill="#525564"/>
<rect x="11" y="28" width="1" height="1" fill="#241f2b"/>
<rect x="12" y="28" width="1" height="1" fill="#44042d"/>
<rect x="13" y="28" width="1" height="1" fill="#4c0326"/>
<rect x="14" y="28" width="1" height="1" fill="#851826"/>
<rect x="15" y="28" width="1" height="1" fill="#7f1e37"/>
<rect x="16" y="28" width="1" height="1" fill="#6d112a"/>
<rect x="17" y="28" width="1" height="1" fill="#861d28"/>
<rect x="18" y="28" width="1" height="1" fill="#4d0f20"/>
<rect x="19" y="28" width="1" height="1" fill="#d2d0d4"/>
<rect x="20" y="28" width="1" height="1" fill="#505258"/>
<rect x="21" y="28" width="1" height="1" fill="#455163"/>
<rect x="0" y="29" width="1" height="1" fill="#667b8b"/>
<rect x="1" y="29" width="1" height="1" fill="#151722"/>
<rect x="2" y="29" width="1" height="1" fill="#862127"/>
<rect x="3" y="29" width="1" height="1" fill="#80242c"/>
<rect x="4" y="29" width="1" height="1" fill="#f0f4f9"/>
<rect x="5" y="29" width="1" height="1" fill="#909cac"/>
<rect x="6" y="29" width="1" height="1" fill="#8f9ba9"/>
<rect x="7" y="29" width="1" height="1" fill="#515465"/>
<rect x="8" y="29" width="1" height="1" fill="#515362"/>
<rect x="9" y="29" width="1" height="1" fill="#525463"/>
<rect x="10" y="29" width="1" height="1" fill="#7d8792"/>
<rect x="11" y="29" width="1" height="1" fill="#440531"/>
<rect x="12" y="29" width="1" height="1" fill="#48042b"/>
<rect x="13" y="29" width="1" height="1" fill="#641327"/>
<rect x="14" y="29" width="1" height="1" fill="#881e28"/>
<rect x="15" y="29" width="1" height="1" fill="#801b2e"/>
<rect x="16" y="29" width="1" height="1" fill="#69132a"/>
<rect x="17" y="29" width="1" height="1" fill="#871e27"/>
<rect x="18" y="29" width="1" height="1" fill="#681c25"/>
<rect x="19" y="29" width="1" height="1" fill="#060912"/>
<rect x="21" y="29" width="1" height="1" fill="#01020a"/>
<rect x="0" y="30" width="1" height="1" fill="#596b7d"/>
<rect x="1" y="30" width="1" height="1" fill="#651d2b"/>
<rect x="2" y="30" width="1" height="1" fill="#8a1e2a"/>
<rect x="3" y="30" width="1" height="1" fill="#070104"/>
<rect x="4" y="30" width="1" height="1" fill="#939fa9"/>
<rect x="5" y="30" width="1" height="1" fill="#8e9caa"/>
<rect x="6" y="30" width="1" height="1" fill="#373d4f"/>
<rect x="7" y="30" width="1" height="1" fill="#525463"/>
<rect x="8" y="30" width="1" height="1" fill="#515462"/>
<rect x="9" y="30" width="1" height="1" fill="#707686"/>
<rect x="10" y="30" width="1" height="1" fill="#11000e"/>
<rect x="11" y="30" width="1" height="1" fill="#76182b"/>
<rect x="12" y="30" width="1" height="1" fill="#4f0223"/>
<rect x="13" y="30" width="1" height="1" fill="#610d22"/>
<rect x="14" y="30" width="1" height="1" fill="#881d27"/>
<rect x="15" y="30" width="1" height="1" fill="#841a28"/>
<rect x="16" y="30" width="1" height="1" fill="#4f0223"/>
<rect x="17" y="30" width="1" height="1" fill="#891e26"/>
<rect x="18" y="30" width="1" height="1" fill="#78222d"/>
<rect x="19" y="30" width="1" height="1" fill="#727786"/>
<rect x="0" y="31" width="1" height="1" fill="#0a0817"/>
<rect x="1" y="31" width="1" height="1" fill="#831f26"/>
<rect x="2" y="31" width="1" height="1" fill="#59161b"/>
<rect x="3" y="31" width="1" height="1" fill="#c3cbd6"/>
<rect x="4" y="31" width="1" height="1" fill="#909dab"/>
<rect x="5" y="31" width="1" height="1" fill="#657081"/>
<rect x="6" y="31" width="1" height="1" fill="#525263"/>
<rect x="7" y="31" width="1" height="1" fill="#525463"/>
<rect x="8" y="31" width="1" height="1" fill="#4f5362"/>
<rect x="9" y="31" width="1" height="1" fill="#4f515c"/>
<rect x="10" y="31" width="1" height="1" fill="#47032b"/>
<rect x="11" y="31" width="1" height="1" fill="#851e23"/>
<rect x="12" y="31" width="1" height="1" fill="#73142c"/>
<rect x="13" y="31" width="1" height="1" fill="#731224"/>
<rect x="14" y="31" width="1" height="1" fill="#871c26"/>
<rect x="15" y="31" width="1" height="1" fill="#831926"/>
<rect x="16" y="31" width="1" height="1" fill="#55042a"/>
<rect x="17" y="31" width="1" height="1" fill="#8b1d26"/>
<rect x="18" y="31" width="1" height="1" fill="#801f26"/>
<rect x="19" y="31" width="1" height="1" fill="#475766"/>
<rect x="20" y="31" width="1" height="1" fill="#757579"/>
<rect x="0" y="32" width="1" height="1" fill="#7f1e28"/>
<rect x="1" y="32" width="1" height="1" fill="#831e27"/>
<rect x="2" y="32" width="1" height="1" fill="#c9c7cb"/>
<rect x="3" y="32" width="1" height="1" fill="#909dab"/>
<rect x="4" y="32" width="1" height="1" fill="#919dac"/>
<rect x="5" y="32" width="1" height="1" fill="#4c4f61"/>
<rect x="6" y="32" width="1" height="1" fill="#535363"/>
<rect x="7" y="32" width="1" height="1" fill="#525365"/>
<rect x="8" y="32" width="1" height="1" fill="#79838f"/>
<rect x="9" y="32" width="1" height="1" fill="#390823"/>
<rect x="10" y="32" width="1" height="1" fill="#831c26"/>
<rect x="11" y="32" width="1" height="1" fill="#861c28"/>
<rect x="12" y="32" width="1" height="1" fill="#761529"/>
<rect x="13" y="32" width="1" height="1" fill="#791324"/>
<rect x="14" y="32" width="1" height="1" fill="#881d27"/>
<rect x="15" y="32" width="1" height="1" fill="#851d2a"/>
<rect x="16" y="32" width="1" height="1" fill="#520426"/>
<rect x="17" y="32" width="1" height="1" fill="#871d26"/>
<rect x="18" y="32" width="1" height="1" fill="#851d26"/>
<rect x="19" y="32" width="1" height="1" fill="#171525"/>
<rect x="20" y="32" width="1" height="1" fill="#151b25"/>
<rect x="0" y="33" width="1" height="1" fill="#821f24"/>
<rect x="1" y="33" width="1" height="1" fill="#160003"/>
<rect x="2" y="33" width="1" height="1" fill="#a0afb7"/>
<rect x="3" y="33" width="1" height="1" fill="#8f9ba9"/>
<rect x="4" y="33" width="1" height="1" fill="#293043"/>
<rect x="5" y="33" width="1" height="1" fill="#525462"/>
<rect x="6" y="33" width="1" height="1" fill="#525365"/>
<rect x="7" y="33" width="1" height="1" fill="#5e6175"/>
<rect x="8" y="33" width="1" height="1" fill="#140d18"/>
<rect x="9" y="33" width="1" height="1" fill="#832134"/>
<rect x="10" y="33" width="1" height="1" fill="#871e27"/>
<rect x="11" y="33" width="1" height="1" fill="#861b28"/>
<rect x="12" y="33" width="1" height="1" fill="#741429"/>
<rect x="13" y="33" width="1" height="1" fill="#7a1220"/>
<rect x="14" y="33" width="1" height="1" fill="#881e25"/>
<rect x="15" y="33" width="1" height="1" fill="#851c2a"/>
<rect x="16" y="33" width="1" height="1" fill="#6d142b"/>
<rect x="17" y="33" width="1" height="1" fill="#871c27"/>
<rect x="18" y="33" width="1" height="1" fill="#8c1c28"/>
<rect x="19" y="33" width="1" height="1" fill="#19010d"/>
<rect x="20" y="33" width="1" height="1" fill="#8496a4"/>
<rect x="0" y="34" width="1" height="1" fill="#651c26"/>
<rect x="1" y="34" width="1" height="1" fill="#e6f1f1"/>
<rect x="2" y="34" width="1" height="1" fill="#8b9ba6"/>
<rect x="3" y="34" width="1" height="1" fill="#939baa"/>
<rect x="4" y="34" width="1" height="1" fill="#515362"/>
<rect x="5" y="34" width="1" height="1" fill="#535463"/>
<rect x="6" y="34" width="1" height="1" fill="#515365"/>
<rect x="7" y="34" width="1" height="1" fill="#7e8392"/>
<rect x="8" y="34" width="1" height="1" fill="#4e0221"/>
<rect x="9" y="34" width="1" height="1" fill="#841e26"/>
<rect x="10" y="34" width="1" height="1" fill="#871d27"/>
<rect x="11" y="34" width="1" height="1" fill="#861d29"/>
<rect x="12" y="34" width="1" height="1" fill="#731428"/>
<rect x="13" y="34" width="1" height="1" fill="#881e25"/>
<rect x="14" y="34" width="1" height="1" fill="#8a1c25"/>
<rect x="15" y="34" width="1" height="1" fill="#851c2b"/>
<rect x="16" y="34" width="1" height="1" fill="#6b1226"/>
<rect x="17" y="34" width="1" height="1" fill="#841c2a"/>
<rect x="18" y="34" width="1" height="1" fill="#881c29"/>
<rect x="19" y="34" width="1" height="1" fill="#540f1d"/>
<rect x="20" y="34" width="1" height="1" fill="#6f8190"/>
<rect x="0" y="35" width="1" height="1" fill="#3a3839"/>
<rect x="1" y="35" width="1" height="1" fill="#8a99a6"/>
<rect x="2" y="35" width="1" height="1" fill="#8f9da9"/>
<rect x="3" y="35" width="1" height="1" fill="#3d4255"/>
<rect x="4" y="35" width="1" height="1" fill="#525463"/>
<rect x="5" y="35" width="1" height="1" fill="#515362"/>
<rect x="6" y="35" width="1" height="1" fill="#7e8494"/>
<rect x="7" y="35" width="1" height="1" fill="#2b061b"/>
<rect x="8" y="35" width="1" height="1" fill="#851e27"/>
<rect x="9" y="35" width="1" height="1" fill="#861d29"/>
<rect x="10" y="35" width="1" height="1" fill="#881d27"/>
<rect x="11" y="35" width="1" height="1" fill="#861d29"/>
<rect x="12" y="35" width="1" height="1" fill="#721427"/>
<rect x="13" y="35" width="1" height="1" fill="#861e25"/>
<rect x="14" y="35" width="1" height="1" fill="#891c25"/>
<rect x="15" y="35" width="1" height="1" fill="#841b28"/>
<rect x="16" y="35" width="1" height="1" fill="#731225"/>
<rect x="17" y="35" width="1" height="1" fill="#7e1d2a"/>
<rect x="18" y="35" width="1" height="1" fill="#851c27"/>
<rect x="19" y="35" width="1" height="1" fill="#83242d"/>
<rect x="20" y="35" width="1" height="1" fill="#4a5b6c"/>
<rect x="21" y="35" width="1" height="1" fill="#15141a"/>
<rect x="1" y="36" width="1" height="1" fill="#8e9ca9"/>
<rect x="2" y="36" width="1" height="1" fill="#656f7d"/>
<rect x="3" y="36" width="1" height="1" fill="#535564"/>
<rect x="4" y="36" width="1" height="1" fill="#525365"/>
<rect x="5" y="36" width="1" height="1" fill="#5e6475"/>
<rect x="6" y="36" width="1" height="1" fill="#100f1b"/>
<rect x="7" y="36" width="1" height="1" fill="#480125"/>
<rect x="8" y="36" width="1" height="1" fill="#861d26"/>
<rect x="9" y="36" width="2" height="1" fill="#881d27"/>
<rect x="11" y="36" width="1" height="1" fill="#881b26"/>
<rect x="12" y="36" width="1" height="1" fill="#73152a"/>
<rect x="13" y="36" width="1" height="1" fill="#881d24"/>
<rect x="14" y="36" width="1" height="1" fill="#8a1c27"/>
<rect x="15" y="36" width="1" height="1" fill="#871b27"/>
<rect x="16" y="36" width="1" height="1" fill="#741223"/>
<rect x="17" y="36" width="1" height="1" fill="#6c0f2a"/>
<rect x="18" y="36" width="1" height="1" fill="#871d27"/>
<rect x="19" y="36" width="1" height="1" fill="#85202c"/>
<rect x="20" y="36" width="1" height="1" fill="#3f4c5b"/>
<rect x="21" y="36" width="1" height="1" fill="#000610"/>
<rect x="0" y="37" width="1" height="1" fill="#8a99a8"/>
<rect x="1" y="37" width="1" height="1" fill="#93a1ae"/>
<rect x="2" y="37" width="1" height="1" fill="#555365"/>
<rect x="3" y="37" width="2" height="1" fill="#525463"/>
<rect x="5" y="37" width="1" height="1" fill="#797e8d"/>
<rect x="6" y="37" width="1" height="1" fill="#45042a"/>
<rect x="7" y="37" width="1" height="1" fill="#7d1b31"/>
<rect x="8" y="37" width="1" height="1" fill="#881a29"/>
<rect x="9" y="37" width="1" height="1" fill="#881b27"/>
<rect x="10" y="37" width="1" height="1" fill="#881d27"/>
<rect x="11" y="37" width="1" height="1" fill="#861c24"/>
<rect x="12" y="37" width="1" height="1" fill="#781427"/>
<rect x="13" y="37" width="1" height="1" fill="#881c26"/>
<rect x="14" y="37" width="1" height="1" fill="#881d27"/>
<rect x="15" y="37" width="1" height="1" fill="#881e27"/>
<rect x="16" y="37" width="1" height="1" fill="#751324"/>
<rect x="17" y="37" width="1" height="1" fill="#690f27"/>
<rect x="18" y="37" width="1" height="1" fill="#881d27"/>
<rect x="19" y="37" width="1" height="1" fill="#851e27"/>
<rect x="20" y="37" width="1" height="1" fill="#232437"/>
<rect x="21" y="37" width="1" height="1" fill="#6b7987"/>
<rect x="0" y="38" width="1" height="1" fill="#8897a7"/>
<rect x="1" y="38" width="1" height="1" fill="#303646"/>
<rect x="2" y="38" width="1" height="1" fill="#505163"/>
<rect x="3" y="38" width="1" height="1" fill="#525463"/>
<rect x="4" y="38" width="1" height="1" fill="#5d6474"/>
<rect x="5" y="38" width="1" height="1" fill="#1e0419"/>
<rect x="6" y="38" width="1" height="1" fill="#45052c"/>
<rect x="7" y="38" width="1" height="1" fill="#8a1c26"/>
<rect x="8" y="38" width="1" height="1" fill="#861d25"/>
<rect x="9" y="38" width="1" height="1" fill="#7f1e2e"/>
<rect x="10" y="38" width="1" height="1" fill="#881d27"/>
<rect x="11" y="38" width="1" height="1" fill="#881d26"/>
<rect x="12" y="38" width="1" height="1" fill="#881c27"/>
<rect x="13" y="38" width="1" height="1" fill="#891c26"/>
<rect x="14" y="38" width="1" height="1" fill="#881d27"/>
<rect x="15" y="38" width="1" height="1" fill="#891d26"/>
<rect x="16" y="38" width="1" height="1" fill="#741422"/>
<rect x="17" y="38" width="1" height="1" fill="#5a0826"/>
<rect x="18" y="38" width="1" height="1" fill="#881d27"/>
<rect x="19" y="38" width="1" height="1" fill="#8a1c27"/>
<rect x="20" y="38" width="1" height="1" fill="#15010c"/>
<rect x="21" y="38" width="1" height="1" fill="#6e7c8a"/>
<rect x="0" y="39" width="1" height="1" fill="#94a0ad"/>
<rect x="1" y="39" width="1" height="1" fill="#4f5062"/>
<rect x="2" y="39" width="1" height="1" fill="#515264"/>
<rect x="3" y="39" width="1" height="1" fill="#4f5263"/>
<rect x="4" y="39" width="1" height="1" fill="#545862"/>
<rect x="5" y="39" width="1" height="1" fill="#47022d"/>
<rect x="6" y="39" width="1" height="1" fill="#4e0026"/>
<rect x="7" y="39" width="1" height="1" fill="#871b25"/>
<rect x="8" y="39" width="1" height="1" fill="#851d29"/>
<rect x="9" y="39" width="1" height="1" fill="#871d26"/>
<rect x="10" y="39" width="1" height="1" fill="#881d27"/>
<rect x="11" y="39" width="1" height="1" fill="#871c29"/>
<rect x="12" y="39" width="1" height="1" fill="#871d26"/>
<rect x="13" y="39" width="2" height="1" fill="#881d27"/>
<rect x="15" y="39" width="1" height="1" fill="#871d27"/>
<rect x="16" y="39" width="1" height="1" fill="#7a1524"/>
<rect x="17" y="39" width="1" height="1" fill="#5e0b29"/>
<rect x="18" y="39" width="2" height="1" fill="#8a1c27"/>
<rect x="20" y="39" width="1" height="1" fill="#751724"/>
<rect x="21" y="39" width="1" height="1" fill="#2e2d30"/>
<rect x="0" y="40" width="1" height="1" fill="#46495c"/>
<rect x="1" y="40" width="1" height="1" fill="#515264"/>
<rect x="2" y="40" width="1" height="1" fill="#525365"/>
<rect x="3" y="40" width="1" height="1" fill="#7e8193"/>
<rect x="4" y="40" width="1" height="1" fill="#400628"/>
<rect x="5" y="40" width="1" height="1" fill="#5c0a27"/>
<rect x="6" y="40" width="1" height="1" fill="#741627"/>
<rect x="7" y="40" width="1" height="1" fill="#831d29"/>
<rect x="8" y="40" width="1" height="1" fill="#701430"/>
<rect x="9" y="40" width="1" height="1" fill="#8c1c26"/>
<rect x="10" y="40" width="1" height="1" fill="#881d27"/>
<rect x="11" y="40" width="1" height="1" fill="#871d27"/>
<rect x="12" y="40" width="1" height="1" fill="#6b0d25"/>
<rect x="13" y="40" width="1" height="1" fill="#891c27"/>
<rect x="14" y="40" width="1" height="1" fill="#881d27"/>
<rect x="15" y="40" width="1" height="1" fill="#871d25"/>
<rect x="16" y="40" width="1" height="1" fill="#731927"/>
<rect x="17" y="40" width="1" height="1" fill="#5f0c28"/>
<rect x="18" y="40" width="1" height="1" fill="#881e25"/>
<rect x="19" y="40" width="1" height="1" fill="#861d25"/>
<rect x="20" y="40" width="1" height="1" fill="#821e27"/>
<rect x="21" y="40" width="1" height="1" fill="#343338"/>
<rect x="0" y="41" width="1" height="1" fill="#4f5265"/>
<rect x="1" y="41" width="1" height="1" fill="#515465"/>
<rect x="2" y="41" width="1" height="1" fill="#585b6c"/>
<rect x="3" y="41" width="1" height="1" fill="#0a0d13"/>
<rect x="4" y="41" width="1" height="1" fill="#49022b"/>
<rect x="5" y="41" width="1" height="1" fill="#841b26"/>
<rect x="6" y="41" width="1" height="1" fill="#891d22"/>
<rect x="7" y="41" width="1" height="1" fill="#841d27"/>
<rect x="8" y="41" width="1" height="1" fill="#49052b"/>
<rect x="9" y="41" width="1" height="1" fill="#8a1c29"/>
<rect x="10" y="41" width="1" height="1" fill="#881d27"/>
<rect x="11" y="41" width="1" height="1" fill="#871d25"/>
<rect x="12" y="41" width="1" height="1" fill="#4e0629"/>
<rect x="13" y="41" width="1" height="1" fill="#871d25"/>
<rect x="14" y="41" width="1" height="1" fill="#881d27"/>
<rect x="15" y="41" width="1" height="1" fill="#891c25"/>
<rect x="16" y="41" width="1" height="1" fill="#7b202c"/>
<rect x="17" y="41" width="1" height="1" fill="#310618"/>
<rect x="18" y="41" width="1" height="1" fill="#6d131f"/>
<rect x="19" y="41" width="1" height="1" fill="#821e26"/>
<rect x="20" y="41" width="1" height="1" fill="#871d25"/>
<rect x="21" y="41" width="1" height="1" fill="#39383e"/>
<rect x="0" y="42" width="1" height="1" fill="#4f5161"/>
<rect x="1" y="42" width="1" height="1" fill="#515264"/>
<rect x="2" y="42" width="1" height="1" fill="#707482"/>
<rect x="3" y="42" width="1" height="1" fill="#450429"/>
<rect x="4" y="42" width="1" height="1" fill="#781c27"/>
<rect x="5" y="42" width="1" height="1" fill="#5f171e"/>
<rect x="6" y="42" width="1" height="1" fill="#861e25"/>
<rect x="7" y="42" width="1" height="1" fill="#690f23"/>
<rect x="8" y="42" width="1" height="1" fill="#4d0229"/>
<rect x="9" y="42" width="1" height="1" fill="#861d26"/>
<rect x="10" y="42" width="1" height="1" fill="#881d27"/>
<rect x="11" y="42" width="1" height="1" fill="#881d26"/>
<rect x="12" y="42" width="1" height="1" fill="#4b0424"/>
<rect x="13" y="42" width="1" height="1" fill="#7f1a29"/>
<rect x="14" y="42" width="1" height="1" fill="#881d27"/>
<rect x="15" y="42" width="1" height="1" fill="#871d27"/>
<rect x="16" y="42" width="1" height="1" fill="#77172a"/>
<rect x="17" y="42" width="1" height="1" fill="#10091c"/>
<rect x="18" y="42" width="1" height="1" fill="#671125"/>
<rect x="19" y="42" width="1" height="1" fill="#6b1022"/>
<rect x="20" y="42" width="1" height="1" fill="#871e27"/>
<rect x="21" y="42" width="1" height="1" fill="#340a11"/>
<rect x="0" y="43" width="1" height="1" fill="#4e5160"/>
<rect x="1" y="43" width="1" height="1" fill="#7f8296"/>
<rect x="2" y="43" width="1" height="1" fill="#27071d"/>
<rect x="3" y="43" width="1" height="1" fill="#47042a"/>
<rect x="4" y="43" width="1" height="1" fill="#48141c"/>
<rect x="5" y="43" width="1" height="1" fill="#65171f"/>
<rect x="6" y="43" width="1" height="1" fill="#871d25"/>
<rect x="7" y="43" width="1" height="1" fill="#1f0310"/>
<rect x="8" y="43" width="1" height="1" fill="#75172a"/>
<rect x="9" y="43" width="1" height="1" fill="#861c25"/>
<rect x="10" y="43" width="1" height="1" fill="#8a1c25"/>
<rect x="11" y="43" width="1" height="1" fill="#861e25"/>
<rect x="12" y="43" width="1" height="1" fill="#4e052d"/>
<rect x="13" y="43" width="1" height="1" fill="#7b1c31"/>
<rect x="14" y="43" width="1" height="1" fill="#8a1c27"/>
<rect x="15" y="43" width="1" height="1" fill="#861d26"/>
<rect x="16" y="43" width="1" height="1" fill="#641026"/>
<rect x="17" y="43" width="1" height="1" fill="#2b0b1a"/>
<rect x="18" y="43" width="1" height="1" fill="#6d1123"/>
<rect x="19" y="43" width="1" height="1" fill="#741226"/>
<rect x="20" y="43" width="1" height="1" fill="#8a1e29"/>
<rect x="21" y="43" width="1" height="1" fill="#711e2b"/>
<rect x="0" y="44" width="1" height="1" fill="#848a9d"/>
<rect x="1" y="44" width="1" height="1" fill="#040109"/>
<rect x="2" y="44" width="1" height="1" fill="#4b032d"/>
<rect x="3" y="44" width="1" height="1" fill="#630425"/>
<rect x="4" y="44" width="1" height="1" fill="#871c2b"/>
<rect x="5" y="44" width="1" height="1" fill="#851c25"/>
<rect x="6" y="44" width="1" height="1" fill="#7d1d29"/>
<rect x="7" y="44" width="1" height="1" fill="#141124"/>
<rect x="8" y="44" width="1" height="1" fill="#801d26"/>
<rect x="9" y="44" width="1" height="1" fill="#801b2a"/>
<rect x="10" y="44" width="1" height="1" fill="#881d29"/>
<rect x="11" y="44" width="1" height="1" fill="#881c2a"/>
<rect x="12" y="44" width="1" height="1" fill="#3f0525"/>
<rect x="13" y="44" width="1" height="1" fill="#691028"/>
<rect x="14" y="44" width="1" height="1" fill="#8b1c27"/>
<rect x="15" y="44" width="1" height="1" fill="#871c26"/>
<rect x="16" y="44" width="1" height="1" fill="#29050a"/>
<rect x="17" y="44" width="1" height="1" fill="#701227"/>
<rect x="18" y="44" width="1" height="1" fill="#6c1226"/>
<rect x="19" y="44" width="1" height="1" fill="#6f1122"/>
<rect x="20" y="44" width="1" height="1" fill="#771426"/>
<rect x="21" y="44" width="1" height="1" fill="#881d28"/>
<rect x="0" y="45" width="1" height="1" fill="#360820"/>
<rect x="1" y="45" width="1" height="1" fill="#48042b"/>
<rect x="2" y="45" width="1" height="1" fill="#490228"/>
<rect x="3" y="45" width="1" height="1" fill="#831d28"/>
<rect x="4" y="45" width="1" height="1" fill="#822332"/>
<rect x="5" y="45" width="1" height="1" fill="#0a0316"/>
<rect x="6" y="45" width="1" height="1" fill="#2a080d"/>
<rect x="7" y="45" width="1" height="1" fill="#121021"/>
<rect x="8" y="45" width="1" height="1" fill="#480b1b"/>
<rect x="9" y="45" width="1" height="1" fill="#741a27"/>
<rect x="10" y="45" width="1" height="1" fill="#861e26"/>
<rect x="11" y="45" width="1" height="1" fill="#871a29"/>
<rect x="12" y="45" width="1" height="1" fill="#5b5258"/>
<rect x="13" y="45" width="1" height="1" fill="#721e2b"/>
<rect x="14" y="45" width="1" height="1" fill="#7d1b2a"/>
<rect x="15" y="45" width="1" height="1" fill="#881e26"/>
<rect x="16" y="45" width="1" height="1" fill="#190a18"/>
<rect x="17" y="45" width="1" height="1" fill="#6f1529"/>
<rect x="18" y="45" width="1" height="1" fill="#6e1224"/>
<rect x="19" y="45" width="1" height="1" fill="#430e22"/>
<rect x="20" y="45" width="1" height="1" fill="#6b1024"/>
<rect x="21" y="45" width="1" height="1" fill="#8a1f24"/>
<rect x="0" y="46" width="1" height="1" fill="#430829"/>
<rect x="1" y="46" width="1" height="1" fill="#2a2a2d"/>
<rect x="2" y="46" width="1" height="1" fill="#480927"/>
<rect x="3" y="46" width="1" height="1" fill="#811c23"/>
<rect x="4" y="46" width="1" height="1" fill="#04020f"/>
<rect x="5" y="46" width="1" height="1" fill="#16141e"/>
<rect x="6" y="46" width="1" height="1" fill="#0e0813"/>
<rect x="7" y="46" width="1" height="1" fill="#302324"/>
<rect x="8" y="46" width="1" height="1" fill="#220810"/>
<rect x="9" y="46" width="1" height="1" fill="#120e19"/>
<rect x="10" y="46" width="1" height="1" fill="#8a1c24"/>
<rect x="11" y="46" width="1" height="1" fill="#831b26"/>
<rect x="12" y="46" width="1" height="1" fill="#948f93"/>
<rect x="13" y="46" width="1" height="1" fill="#3b0f1e"/>
<rect x="14" y="46" width="1" height="1" fill="#3d3f43"/>
<rect x="15" y="46" width="1" height="1" fill="#2a0d14"/>
<rect x="16" y="46" width="1" height="1" fill="#11101e"/>
<rect x="17" y="46" width="1" height="1" fill="#0b0411"/>
<rect x="18" y="46" width="1" height="1" fill="#6e1327"/>
<rect x="19" y="46" width="1" height="1" fill="#0c0c19"/>
<rect x="20" y="46" width="1" height="1" fill="#681023"/>
<rect x="21" y="46" width="1" height="1" fill="#891d2a"/>
<rect x="2" y="47" width="1" height="1" fill="#300b1b"/>
<rect x="4" y="47" width="1" height="1" fill="#161a25"/>
<rect x="5" y="47" width="1" height="1" fill="#382020"/>
<rect x="6" y="47" width="1" height="1" fill="#39251f"/>
<rect x="7" y="47" width="1" height="1" fill="#2d1b1e"/>
<rect x="8" y="47" width="1" height="1" fill="#171823"/>
<rect x="9" y="47" width="1" height="1" fill="#090714"/>
<rect x="10" y="47" width="1" height="1" fill="#7f1a2d"/>
<rect x="11" y="47" width="1" height="1" fill="#871b2a"/>
<rect x="12" y="47" width="1" height="1" fill="#79787d"/>
<rect x="15" y="47" width="1" height="1" fill="#12111b"/>
<rect x="16" y="47" width="1" height="1" fill="#37282b"/>
<rect x="17" y="47" width="1" height="1" fill="#312226"/>
<rect x="18" y="47" width="1" height="1" fill="#45172c"/>
<rect x="19" y="47" width="1" height="1" fill="#191526"/>
<rect x="20" y="47" width="1" height="1" fill="#240618"/>
<rect x="21" y="47" width="1" height="1" fill="#6f0f21"/>
<rect x="2" y="48" width="1" height="1" fill="#55565a"/>
<rect x="4" y="48" width="1" height="1" fill="#060e1e"/>
<rect x="5" y="48" width="1" height="1" fill="#060615"/>
<rect x="6" y="48" width="1" height="1" fill="#281b1f"/>
<rect x="7" y="48" width="1" height="1" fill="#2e1f1e"/>
<rect x="8" y="48" width="1" height="1" fill="#1b1321"/>
<rect x="9" y="48" width="1" height="1" fill="#02040b"/>
<rect x="10" y="48" width="1" height="1" fill="#390a12"/>
<rect x="11" y="48" width="1" height="1" fill="#1f0712"/>
<rect x="15" y="48" width="1" height="1" fill="#120912"/>
<rect x="16" y="48" width="1" height="1" fill="#27151a"/>
<rect x="17" y="48" width="1" height="1" fill="#3e231f"/>
<rect x="18" y="48" width="1" height="1" fill="#38262d"/>
<rect x="19" y="48" width="1" height="1" fill="#010411"/>
<rect x="20" y="48" width="1" height="1" fill="#354a5a"/>
<rect x="21" y="48" width="1" height="1" fill="#18030f"/>
<rect x="4" y="49" width="1" height="1" fill="#232d3e"/>
<rect x="5" y="49" width="1" height="1" fill="#596a78"/>
<rect x="6" y="49" width="1" height="1" fill="#607381"/>
<rect x="7" y="49" width="1" height="1" fill="#5a6c7c"/>
<rect x="8" y="49" width="1" height="1" fill="#485969"/>
<rect x="9" y="49" width="1" height="1" fill="#000111"/>
<rect x="10" y="49" width="1" height="1" fill="#a4a5a7"/>
<rect x="14" y="49" width="1" height="1" fill="#33323a"/>
<rect x="15" y="49" width="1" height="1" fill="#231928"/>
<rect x="16" y="49" width="1" height="1" fill="#211926"/>
<rect x="17" y="49" width="1" height="1" fill="#0f0b11"/>
<rect x="18" y="49" width="1" height="1" fill="#3b404d"/>
<rect x="19" y="49" width="1" height="1" fill="#49515f"/>
<rect x="20" y="49" width="1" height="1" fill="#41495b"/>
<rect x="21" y="49" width="1" height="1" fill="#050912"/>
<rect x="4" y="50" width="1" height="1" fill="#232d3f"/>
<rect x="5" y="50" width="1" height="1" fill="#94a7b3"/>
<rect x="6" y="50" width="1" height="1" fill="#91a2af"/>
<rect x="7" y="50" width="1" height="1" fill="#4c5b69"/>
<rect x="8" y="50" width="1" height="1" fill="#3f4c5a"/>
<rect x="9" y="50" width="1" height="1" fill="#1c1b23"/>
<rect x="14" y="50" width="1" height="1" fill="#00020b"/>
<rect x="15" y="50" width="1" height="1" fill="#364353"/>
<rect x="16" y="50" width="1" height="1" fill="#334050"/>
<rect x="17" y="50" width="1" height="1" fill="#2e3e4d"/>
<rect x="18" y="50" width="1" height="1" fill="#161928"/>
<rect x="19" y="50" width="1" height="1" fill="#344056"/>
<rect x="20" y="50" width="1" height="1" fill="#60707b"/>
<rect x="4" y="51" width="1" height="1" fill="#2e1a1b"/>
<rect x="5" y="51" width="1" height="1" fill="#302120"/>
<rect x="6" y="51" width="1" height="1" fill="#1a1b29"/>
<rect x="7" y="51" width="1" height="1" fill="#1d202d"/>
<rect x="8" y="51" width="1" height="1" fill="#180e1a"/>
<rect x="14" y="51" width="1" height="1" fill="#01040d"/>
<rect x="15" y="51" width="1" height="1" fill="#344252"/>
<rect x="16" y="51" width="1" height="1" fill="#586a78"/>
<rect x="17" y="51" width="1" height="1" fill="#5a6a79"/>
<rect x="18" y="51" width="1" height="1" fill="#515c66"/>
<rect x="19" y="51" width="1" height="1" fill="#455567"/>
<rect x="20" y="51" width="1" height="1" fill="#131827"/>
<rect x="4" y="52" width="1" height="1" fill="#303b4a"/>
<rect x="5" y="52" width="1" height="1" fill="#020512"/>
<rect x="6" y="52" width="1" height="1" fill="#05020d"/>
<rect x="7" y="52" width="1" height="1" fill="#050415"/>
<rect x="8" y="52" width="1" height="1" fill="#0d0a20"/>
<rect x="14" y="52" width="1" height="1" fill="#636268"/>
<rect x="15" y="52" width="1" height="1" fill="#313847"/>
<rect x="16" y="52" width="1" height="1" fill="#3d4854"/>
<rect x="17" y="52" width="1" height="1" fill="#160b12"/>
<rect x="18" y="52" width="1" height="1" fill="#778893"/>
<rect x="19" y="52" width="1" height="1" fill="#5b6c7b"/>
<rect x="20" y="52" width="1" height="1" fill="#3d444c"/>
<rect x="4" y="53" width="1" height="1" fill="#374352"/>
<rect x="5" y="53" width="1" height="1" fill="#8596a3"/>
<rect x="6" y="53" width="1" height="1" fill="#505d6d"/>
<rect x="7" y="53" width="1" height="1" fill="#2e3c4c"/>
<rect x="8" y="53" width="1" height="1" fill="#838383"/>
<rect x="15" y="53" width="1" height="1" fill="#20151d"/>
<rect x="16" y="53" width="1" height="1" fill="#20131a"/>
<rect x="17" y="53" width="1" height="1" fill="#121019"/>
<rect x="18" y="53" width="1" height="1" fill="#353e4e"/>
<rect x="19" y="53" width="1" height="1" fill="#5b6877"/>
<rect x="20" y="53" width="1" height="1" fill="#1b1c27"/>
<rect x="4" y="54" width="1" height="1" fill="#333e4b"/>
<rect x="5" y="54" width="1" height="1" fill="#6a7987"/>
<rect x="6" y="54" width="1" height="1" fill="#4e5e6d"/>
<rect x="7" y="54" width="1" height="1" fill="#232736"/>
<rect x="15" y="54" width="1" height="1" fill="#151a26"/>
<rect x="16" y="54" width="1" height="1" fill="#3c4a5b"/>
<rect x="17" y="54" width="1" height="1" fill="#576772"/>
<rect x="18" y="54" width="1" height="1" fill="#141a2a"/>
<rect x="19" y="54" width="1" height="1" fill="#5a6b79"/>
<rect x="20" y="54" width="1" height="1" fill="#1c1d23"/>
<rect x="3" y="55" width="1" height="1" fill="#393738"/>
<rect x="4" y="55" width="1" height="1" fill="#39414f"/>
<rect x="5" y="55" width="1" height="1" fill="#637281"/>
<rect x="6" y="55" width="1" height="1" fill="#505b6c"/>
<rect x="7" y="55" width="1" height="1" fill="#02020d"/>
<rect x="15" y="55" width="1" height="1" fill="#232226"/>
<rect x="16" y="55" width="1" height="1" fill="#313f52"/>
<rect x="17" y="55" width="1" height="1" fill="#576774"/>
<rect x="18" y="55" width="1" height="1" fill="#222a37"/>
<rect x="19" y="55" width="1" height="1" fill="#516371"/>
<rect x="20" y="55" width="1" height="1" fill="#636367"/>
<rect x="3" y="56" width="1" height="1" fill="#161d27"/>
<rect x="4" y="56" width="1" height="1" fill="#51352f"/>
<rect x="5" y="56" width="1" height="1" fill="#493530"/>
<rect x="6" y="56" width="1" height="1" fill="#34262a"/>
<rect x="7" y="56" width="1" height="1" fill="#03030c"/>
<rect x="16" y="56" width="1" height="1" fill="#425263"/>
<rect x="17" y="56" width="1" height="1" fill="#596978"/>
<rect x="18" y="56" width="1" height="1" fill="#1d2835"/>
<rect x="19" y="56" width="1" height="1" fill="#506173"/>
<rect x="20" y="56" width="1" height="1" fill="#666569"/>
<rect x="3" y="57" width="1" height="1" fill="#414c5c"/>
<rect x="4" y="57" width="1" height="1" fill="#3f4653"/>
<rect x="5" y="57" width="1" height="1" fill="#10141c"/>
<rect x="6" y="57" width="1" height="1" fill="#232734"/>
<rect x="7" y="57" width="1" height="1" fill="#00010c"/>
<rect x="16" y="57" width="1" height="1" fill="#455364"/>
<rect x="17" y="57" width="1" height="1" fill="#526472"/>
<rect x="18" y="57" width="1" height="1" fill="#212a3b"/>
<rect x="19" y="57" width="1" height="1" fill="#576979"/>
<rect x="20" y="57" width="1" height="1" fill="#646468"/>
<rect x="2" y="58" width="1" height="1" fill="#232432"/>
<rect x="3" y="58" width="1" height="1" fill="#343944"/>
<rect x="4" y="58" width="1" height="1" fill="#90a1ae"/>
<rect x="5" y="58" width="1" height="1" fill="#657887"/>
<rect x="6" y="58" width="1" height="1" fill="#3d4657"/>
<rect x="7" y="58" width="1" height="1" fill="#36353e"/>
<rect x="16" y="58" width="1" height="1" fill="#09040b"/>
<rect x="17" y="58" width="1" height="1" fill="#0c0507"/>
<rect x="18" y="58" width="1" height="1" fill="#171b28"/>
<rect x="19" y="58" width="1" height="1" fill="#586879"/>
<rect x="20" y="58" width="1" height="1" fill="#4b515e"/>
<rect x="2" y="59" width="1" height="1" fill="#242935"/>
<rect x="3" y="59" width="1" height="1" fill="#0b101c"/>
<rect x="4" y="59" width="1" height="1" fill="#8b9daa"/>
<rect x="5" y="59" width="1" height="1" fill="#657686"/>
<rect x="6" y="59" width="1" height="1" fill="#445466"/>
<rect x="16" y="59" width="1" height="1" fill="#101021"/>
<rect x="17" y="59" width="1" height="1" fill="#07040f"/>
<rect x="18" y="59" width="1" height="1" fill="#242834"/>
<rect x="19" y="59" width="1" height="1" fill="#4e5f6e"/>
<rect x="20" y="59" width="1" height="1" fill="#85919a"/>
<rect x="3" y="60" width="1" height="1" fill="#101425"/>
<rect x="4" y="60" width="1" height="1" fill="#90a3b1"/>
<rect x="5" y="60" width="1" height="1" fill="#596f7d"/>
<rect x="6" y="60" width="1" height="1" fill="#495a6b"/>
<rect x="16" y="60" width="1" height="1" fill="#3a485b"/>
<rect x="17" y="60" width="1" height="1" fill="#455163"/>
<rect x="18" y="60" width="1" height="1" fill="#394654"/>
<rect x="19" y="60" width="1" height="1" fill="#343b47"/>
<rect x="20" y="60" width="1" height="1" fill="#35414d"/>
<rect x="21" y="60" width="1" height="1" fill="#909fa6"/>
<rect x="4" y="61" width="1" height="1" fill="#5e5f5f"/>
<rect x="5" y="61" width="1" height="1" fill="#616062"/>
<rect x="6" y="61" width="1" height="1" fill="#5c5d5e"/>
<rect x="15" y="61" width="1" height="1" fill="#04040c"/>
<rect x="16" y="61" width="1" height="1" fill="#364456"/>
<rect x="17" y="61" width="1" height="1" fill="#566677"/>
<rect x="18" y="61" width="1" height="1" fill="#323a4c"/>
<rect x="19" y="61" width="1" height="1" fill="#4c5b67"/>
<rect x="20" y="61" width="1" height="1" fill="#596a74"/>
<rect x="21" y="61" width="1" height="1" fill="#5b6a7a"/>
<rect x="15" y="62" width="1" height="1" fill="#010209"/>
<rect x="16" y="62" width="1" height="1" fill="#384758"/>
<rect x="17" y="62" width="1" height="1" fill="#556574"/>
<rect x="18" y="62" width="1" height="1" fill="#394657"/>
<rect x="19" y="62" width="1" height="1" fill="#4a5a68"/>
<rect x="20" y="62" width="1" height="1" fill="#516070"/>
<rect x="21" y="62" width="1" height="1" fill="#0b0f22"/>
<rect x="16" y="63" width="1" height="1" fill="#101422"/>
<rect x="17" y="63" width="1" height="1" fill="#111420"/>
<rect x="18" y="63" width="1" height="1" fill="#141b29"/>
<rect x="19" y="63" width="1" height="1" fill="#050612"/>
<rect x="20" y="63" width="1" height="1" fill="#06060e"/>
<rect x="21" y="63" width="1" height="1" fill="#04030a"/>
</svg>`
  },
  cyber: {
    id: "cyber",
    name: "Cyber Hero",
    price: 70,
    svg: `<svg viewBox="0 0 24 64" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
<rect x="6" y="0" width="1" height="1" fill="#9edbe4"/>
<rect x="15" y="0" width="1" height="1" fill="#44c1e4"/>
<rect x="16" y="0" width="1" height="1" fill="#72b8cd"/>
<rect x="6" y="1" width="1" height="1" fill="#62b4d2"/>
<rect x="7" y="1" width="1" height="1" fill="#48d7f1"/>
<rect x="15" y="1" width="1" height="1" fill="#3fc7e2"/>
<rect x="16" y="1" width="1" height="1" fill="#2ec6e7"/>
<rect x="7" y="2" width="1" height="1" fill="#6efbfd"/>
<rect x="15" y="2" width="1" height="1" fill="#88c6dd"/>
<rect x="16" y="2" width="1" height="1" fill="#65f3fd"/>
<rect x="7" y="3" width="1" height="1" fill="#37aad4"/>
<rect x="8" y="3" width="1" height="1" fill="#46b0d5"/>
<rect x="12" y="3" width="1" height="1" fill="#07060b"/>
<rect x="13" y="3" width="1" height="1" fill="#08070d"/>
<rect x="16" y="3" width="1" height="1" fill="#7ff8fa"/>
<rect x="8" y="4" width="1" height="1" fill="#59edf3"/>
<rect x="10" y="4" width="1" height="1" fill="#0a0410"/>
<rect x="11" y="4" width="1" height="1" fill="#45353f"/>
<rect x="12" y="4" width="1" height="1" fill="#634644"/>
<rect x="13" y="4" width="1" height="1" fill="#40212f"/>
<rect x="14" y="4" width="1" height="1" fill="#516674"/>
<rect x="15" y="4" width="1" height="1" fill="#161122"/>
<rect x="16" y="4" width="1" height="1" fill="#5aeefa"/>
<rect x="17" y="4" width="1" height="1" fill="#a3dee4"/>
<rect x="8" y="5" width="1" height="1" fill="#6edef1"/>
<rect x="9" y="5" width="1" height="1" fill="#050712"/>
<rect x="10" y="5" width="1" height="1" fill="#4d373b"/>
<rect x="11" y="5" width="1" height="1" fill="#452b2f"/>
<rect x="12" y="5" width="1" height="1" fill="#4b2e37"/>
<rect x="13" y="5" width="1" height="1" fill="#4f3136"/>
<rect x="14" y="5" width="1" height="1" fill="#4c2e34"/>
<rect x="15" y="5" width="1" height="1" fill="#3e303c"/>
<rect x="16" y="5" width="1" height="1" fill="#26a5c9"/>
<rect x="17" y="5" width="1" height="1" fill="#1c5460"/>
<rect x="8" y="6" width="1" height="1" fill="#3e4a54"/>
<rect x="9" y="6" width="1" height="1" fill="#2e2433"/>
<rect x="10" y="6" width="1" height="1" fill="#2b1c2a"/>
<rect x="11" y="6" width="1" height="1" fill="#2c1a25"/>
<rect x="12" y="6" width="1" height="1" fill="#2b1a29"/>
<rect x="13" y="6" width="1" height="1" fill="#4a323e"/>
<rect x="14" y="6" width="1" height="1" fill="#4e2f35"/>
<rect x="15" y="6" width="1" height="1" fill="#463031"/>
<rect x="16" y="6" width="1" height="1" fill="#2e222c"/>
<rect x="17" y="6" width="1" height="1" fill="#4d6271"/>
<rect x="8" y="7" width="1" height="1" fill="#020007"/>
<rect x="9" y="7" width="1" height="1" fill="#cc48d0"/>
<rect x="10" y="7" width="1" height="1" fill="#a528b9"/>
<rect x="11" y="7" width="1" height="1" fill="#9d29b5"/>
<rect x="12" y="7" width="1" height="1" fill="#9b28b4"/>
<rect x="13" y="7" width="1" height="1" fill="#a324b5"/>
<rect x="14" y="7" width="1" height="1" fill="#cd36da"/>
<rect x="15" y="7" width="1" height="1" fill="#752a7e"/>
<rect x="16" y="7" width="1" height="1" fill="#47626e"/>
<rect x="17" y="7" width="1" height="1" fill="#070c23"/>
<rect x="8" y="8" width="1" height="1" fill="#05010d"/>
<rect x="9" y="8" width="1" height="1" fill="#b525cb"/>
<rect x="10" y="8" width="1" height="1" fill="#c930d8"/>
<rect x="11" y="8" width="1" height="1" fill="#c62dd5"/>
<rect x="12" y="8" width="1" height="1" fill="#c52bd5"/>
<rect x="13" y="8" width="1" height="1" fill="#c428d3"/>
<rect x="14" y="8" width="1" height="1" fill="#df2ded"/>
<rect x="15" y="8" width="1" height="1" fill="#49115a"/>
<rect x="16" y="8" width="1" height="1" fill="#272c41"/>
<rect x="17" y="8" width="1" height="1" fill="#4b576b"/>
<rect x="8" y="9" width="1" height="1" fill="#27272c"/>
<rect x="9" y="9" width="1" height="1" fill="#101019"/>
<rect x="10" y="9" width="1" height="1" fill="#37232e"/>
<rect x="11" y="9" width="1" height="1" fill="#36222d"/>
<rect x="12" y="9" width="1" height="1" fill="#36232e"/>
<rect x="13" y="9" width="1" height="1" fill="#38222e"/>
<rect x="14" y="9" width="1" height="1" fill="#2d1d2a"/>
<rect x="15" y="9" width="1" height="1" fill="#050111"/>
<rect x="16" y="9" width="1" height="1" fill="#232639"/>
<rect x="17" y="9" width="1" height="1" fill="#437789"/>
<rect x="8" y="10" width="1" height="1" fill="#525156"/>
<rect x="9" y="10" width="1" height="1" fill="#00030a"/>
<rect x="10" y="10" width="1" height="1" fill="#2e414a"/>
<rect x="11" y="10" width="1" height="1" fill="#2e424d"/>
<rect x="12" y="10" width="1" height="1" fill="#314a5c"/>
<rect x="13" y="10" width="1" height="1" fill="#2c3948"/>
<rect x="14" y="10" width="1" height="1" fill="#09060e"/>
<rect x="15" y="10" width="1" height="1" fill="#76595c"/>
<rect x="16" y="10" width="1" height="1" fill="#170a17"/>
<rect x="17" y="10" width="1" height="1" fill="#0f0614"/>
<rect x="7" y="11" width="1" height="1" fill="#283647"/>
<rect x="8" y="11" width="1" height="1" fill="#2b3347"/>
<rect x="9" y="11" width="1" height="1" fill="#283042"/>
<rect x="10" y="11" width="1" height="1" fill="#26313f"/>
<rect x="11" y="11" width="1" height="1" fill="#2b3544"/>
<rect x="12" y="11" width="1" height="1" fill="#283142"/>
<rect x="13" y="11" width="1" height="1" fill="#273041"/>
<rect x="14" y="11" width="1" height="1" fill="#262f40"/>
<rect x="15" y="11" width="1" height="1" fill="#283445"/>
<rect x="16" y="11" width="1" height="1" fill="#334654"/>
<rect x="17" y="11" width="1" height="1" fill="#01040b"/>
<rect x="7" y="12" width="1" height="1" fill="#16182e"/>
<rect x="8" y="12" width="1" height="1" fill="#262d41"/>
<rect x="9" y="12" width="1" height="1" fill="#2a3445"/>
<rect x="10" y="12" width="1" height="1" fill="#2d3748"/>
<rect x="11" y="12" width="1" height="1" fill="#2c3647"/>
<rect x="12" y="12" width="1" height="1" fill="#262d3f"/>
<rect x="13" y="12" width="2" height="1" fill="#273041"/>
<rect x="15" y="12" width="1" height="1" fill="#283042"/>
<rect x="16" y="12" width="1" height="1" fill="#29303f"/>
<rect x="17" y="12" width="1" height="1" fill="#111828"/>
<rect x="18" y="12" width="1" height="1" fill="#1b283a"/>
<rect x="19" y="12" width="1" height="1" fill="#222a3c"/>
<rect x="7" y="13" width="1" height="1" fill="#03030d"/>
<rect x="8" y="13" width="1" height="1" fill="#17192b"/>
<rect x="9" y="13" width="1" height="1" fill="#0c1120"/>
<rect x="10" y="13" width="1" height="1" fill="#010613"/>
<rect x="11" y="13" width="1" height="1" fill="#192029"/>
<rect x="12" y="13" width="1" height="1" fill="#0d0d18"/>
<rect x="13" y="13" width="1" height="1" fill="#0d0e22"/>
<rect x="14" y="13" width="1" height="1" fill="#131529"/>
<rect x="15" y="13" width="1" height="1" fill="#252a3b"/>
<rect x="16" y="13" width="1" height="1" fill="#14182a"/>
<rect x="17" y="13" width="1" height="1" fill="#16192c"/>
<rect x="18" y="13" width="1" height="1" fill="#15192e"/>
<rect x="19" y="13" width="1" height="1" fill="#4db1bf"/>
<rect x="6" y="14" width="1" height="1" fill="#070614"/>
<rect x="7" y="14" width="1" height="1" fill="#0a0b1c"/>
<rect x="8" y="14" width="1" height="1" fill="#1a2537"/>
<rect x="9" y="14" width="1" height="1" fill="#1c2834"/>
<rect x="10" y="14" width="1" height="1" fill="#1e2d3e"/>
<rect x="11" y="14" width="1" height="1" fill="#363f4b"/>
<rect x="12" y="14" width="1" height="1" fill="#222a3e"/>
<rect x="13" y="14" width="2" height="1" fill="#1a2337"/>
<rect x="15" y="14" width="1" height="1" fill="#0d0f22"/>
<rect x="16" y="14" width="1" height="1" fill="#1e293b"/>
<rect x="17" y="14" width="1" height="1" fill="#00010e"/>
<rect x="18" y="14" width="1" height="1" fill="#171c26"/>
<rect x="4" y="15" width="1" height="1" fill="#565458"/>
<rect x="5" y="15" width="1" height="1" fill="#364958"/>
<rect x="6" y="15" width="1" height="1" fill="#314555"/>
<rect x="7" y="15" width="1" height="1" fill="#344557"/>
<rect x="8" y="15" width="1" height="1" fill="#2d404f"/>
<rect x="9" y="15" width="1" height="1" fill="#040811"/>
<rect x="10" y="15" width="1" height="1" fill="#324555"/>
<rect x="11" y="15" width="1" height="1" fill="#020618"/>
<rect x="12" y="15" width="1" height="1" fill="#2f4052"/>
<rect x="13" y="15" width="1" height="1" fill="#2e3f51"/>
<rect x="14" y="15" width="1" height="1" fill="#2f4052"/>
<rect x="15" y="15" width="1" height="1" fill="#161d2f"/>
<rect x="16" y="15" width="1" height="1" fill="#152b3d"/>
<rect x="17" y="15" width="1" height="1" fill="#314c5f"/>
<rect x="18" y="15" width="1" height="1" fill="#304052"/>
<rect x="19" y="15" width="1" height="1" fill="#212838"/>
<rect x="20" y="15" width="1" height="1" fill="#0b0a10"/>
<rect x="4" y="16" width="1" height="1" fill="#262d39"/>
<rect x="5" y="16" width="1" height="1" fill="#2b3849"/>
<rect x="6" y="16" width="1" height="1" fill="#2f3e51"/>
<rect x="7" y="16" width="1" height="1" fill="#323f53"/>
<rect x="8" y="16" width="1" height="1" fill="#222d41"/>
<rect x="9" y="16" width="1" height="1" fill="#7f92a1"/>
<rect x="10" y="16" width="1" height="1" fill="#84cace"/>
<rect x="11" y="16" width="1" height="1" fill="#060515"/>
<rect x="12" y="16" width="1" height="1" fill="#2d3e4e"/>
<rect x="13" y="16" width="2" height="1" fill="#304153"/>
<rect x="15" y="16" width="1" height="1" fill="#2f4152"/>
<rect x="16" y="16" width="1" height="1" fill="#2d4252"/>
<rect x="17" y="16" width="1" height="1" fill="#2a3648"/>
<rect x="18" y="16" width="1" height="1" fill="#161a2c"/>
<rect x="19" y="16" width="1" height="1" fill="#2e3f4e"/>
<rect x="20" y="16" width="1" height="1" fill="#2d3549"/>
<rect x="21" y="16" width="1" height="1" fill="#a2a3a7"/>
<rect x="4" y="17" width="1" height="1" fill="#364758"/>
<rect x="5" y="17" width="1" height="1" fill="#304253"/>
<rect x="6" y="17" width="1" height="1" fill="#2f4051"/>
<rect x="7" y="17" width="1" height="1" fill="#2f4050"/>
<rect x="8" y="17" width="1" height="1" fill="#303342"/>
<rect x="9" y="17" width="1" height="1" fill="#74949b"/>
<rect x="10" y="17" width="1" height="1" fill="#6e96a4"/>
<rect x="11" y="17" width="1" height="1" fill="#445969"/>
<rect x="12" y="17" width="1" height="1" fill="#070616"/>
<rect x="13" y="17" width="2" height="1" fill="#2f4253"/>
<rect x="15" y="17" width="1" height="1" fill="#2f4151"/>
<rect x="16" y="17" width="1" height="1" fill="#2f3f51"/>
<rect x="17" y="17" width="1" height="1" fill="#0e1526"/>
<rect x="18" y="17" width="1" height="1" fill="#354657"/>
<rect x="19" y="17" width="1" height="1" fill="#283445"/>
<rect x="20" y="17" width="1" height="1" fill="#293043"/>
<rect x="21" y="17" width="1" height="1" fill="#3e3e43"/>
<rect x="3" y="18" width="1" height="1" fill="#010107"/>
<rect x="4" y="18" width="1" height="1" fill="#2a3a49"/>
<rect x="5" y="18" width="1" height="1" fill="#1e283a"/>
<rect x="6" y="18" width="1" height="1" fill="#314254"/>
<rect x="7" y="18" width="1" height="1" fill="#303e50"/>
<rect x="8" y="18" width="1" height="1" fill="#1a202c"/>
<rect x="9" y="18" width="1" height="1" fill="#2fe6e9"/>
<rect x="10" y="18" width="1" height="1" fill="#28e0e8"/>
<rect x="11" y="18" width="1" height="1" fill="#2d3542"/>
<rect x="12" y="18" width="1" height="1" fill="#425660"/>
<rect x="13" y="18" width="1" height="1" fill="#314455"/>
<rect x="14" y="18" width="1" height="1" fill="#2f4253"/>
<rect x="15" y="18" width="1" height="1" fill="#202a3b"/>
<rect x="16" y="18" width="1" height="1" fill="#27313f"/>
<rect x="17" y="18" width="1" height="1" fill="#252e3f"/>
<rect x="18" y="18" width="1" height="1" fill="#2b3c4d"/>
<rect x="19" y="18" width="1" height="1" fill="#283345"/>
<rect x="20" y="18" width="1" height="1" fill="#191c2b"/>
<rect x="21" y="18" width="1" height="1" fill="#3d3e42"/>
<rect x="2" y="19" width="1" height="1" fill="#000005"/>
<rect x="3" y="19" width="1" height="1" fill="#202935"/>
<rect x="4" y="19" width="1" height="1" fill="#162130"/>
<rect x="5" y="19" width="1" height="1" fill="#101425"/>
<rect x="6" y="19" width="1" height="1" fill="#334656"/>
<rect x="7" y="19" width="1" height="1" fill="#344355"/>
<rect x="8" y="19" width="1" height="1" fill="#396670"/>
<rect x="9" y="19" width="1" height="1" fill="#16e3e1"/>
<rect x="10" y="19" width="1" height="1" fill="#41edeb"/>
<rect x="11" y="19" width="1" height="1" fill="#091722"/>
<rect x="12" y="19" width="1" height="1" fill="#212234"/>
<rect x="13" y="19" width="1" height="1" fill="#426779"/>
<rect x="14" y="19" width="1" height="1" fill="#406477"/>
<rect x="15" y="19" width="1" height="1" fill="#0b1525"/>
<rect x="16" y="19" width="1" height="1" fill="#050717"/>
<rect x="17" y="19" width="1" height="1" fill="#232b3d"/>
<rect x="18" y="19" width="1" height="1" fill="#273242"/>
<rect x="19" y="19" width="1" height="1" fill="#273646"/>
<rect x="20" y="19" width="1" height="1" fill="#314454"/>
<rect x="21" y="19" width="1" height="1" fill="#202431"/>
<rect x="2" y="20" width="1" height="1" fill="#282e3c"/>
<rect x="3" y="20" width="1" height="1" fill="#2e404e"/>
<rect x="4" y="20" width="1" height="1" fill="#191e2f"/>
<rect x="5" y="20" width="1" height="1" fill="#000007"/>
<rect x="6" y="20" width="1" height="1" fill="#272d41"/>
<rect x="7" y="20" width="1" height="1" fill="#282f41"/>
<rect x="8" y="20" width="1" height="1" fill="#3c9599"/>
<rect x="9" y="20" width="1" height="1" fill="#19e6e9"/>
<rect x="10" y="20" width="1" height="1" fill="#53f5f9"/>
<rect x="11" y="20" width="1" height="1" fill="#5c9595"/>
<rect x="12" y="20" width="1" height="1" fill="#00020f"/>
<rect x="13" y="20" width="1" height="1" fill="#283140"/>
<rect x="14" y="20" width="1" height="1" fill="#293241"/>
<rect x="15" y="20" width="1" height="1" fill="#01051a"/>
<rect x="16" y="20" width="1" height="1" fill="#050a1c"/>
<rect x="17" y="20" width="1" height="1" fill="#090c1d"/>
<rect x="18" y="20" width="1" height="1" fill="#293242"/>
<rect x="19" y="20" width="1" height="1" fill="#202837"/>
<rect x="20" y="20" width="1" height="1" fill="#010215"/>
<rect x="21" y="20" width="1" height="1" fill="#000214"/>
<rect x="1" y="21" width="1" height="1" fill="#9b9c9f"/>
<rect x="2" y="21" width="1" height="1" fill="#131a2e"/>
<rect x="3" y="21" width="1" height="1" fill="#273343"/>
<rect x="4" y="21" width="1" height="1" fill="#262d3e"/>
<rect x="5" y="21" width="1" height="1" fill="#01000f"/>
<rect x="6" y="21" width="1" height="1" fill="#2a3044"/>
<rect x="7" y="21" width="1" height="1" fill="#252f40"/>
<rect x="8" y="21" width="1" height="1" fill="#3d959a"/>
<rect x="9" y="21" width="1" height="1" fill="#1ce6ea"/>
<rect x="10" y="21" width="1" height="1" fill="#2bf0ee"/>
<rect x="11" y="21" width="1" height="1" fill="#5b9c9d"/>
<rect x="12" y="21" width="1" height="1" fill="#00010e"/>
<rect x="13" y="21" width="2" height="1" fill="#293241"/>
<rect x="15" y="21" width="1" height="1" fill="#242a3d"/>
<rect x="16" y="21" width="1" height="1" fill="#0b0c1d"/>
<rect x="17" y="21" width="1" height="1" fill="#131b2b"/>
<rect x="18" y="21" width="1" height="1" fill="#2c4251"/>
<rect x="19" y="21" width="1" height="1" fill="#22273b"/>
<rect x="20" y="21" width="1" height="1" fill="#283749"/>
<rect x="21" y="21" width="1" height="1" fill="#2b3447"/>
<rect x="1" y="22" width="1" height="1" fill="#2c2c31"/>
<rect x="2" y="22" width="2" height="1" fill="#2f3f50"/>
<rect x="4" y="22" width="1" height="1" fill="#1b2135"/>
<rect x="5" y="22" width="1" height="1" fill="#060616"/>
<rect x="6" y="22" width="1" height="1" fill="#15172a"/>
<rect x="7" y="22" width="1" height="1" fill="#292f43"/>
<rect x="8" y="22" width="1" height="1" fill="#3f9298"/>
<rect x="9" y="22" width="1" height="1" fill="#19e6e8"/>
<rect x="10" y="22" width="1" height="1" fill="#41f4f4"/>
<rect x="11" y="22" width="1" height="1" fill="#599f9d"/>
<rect x="12" y="22" width="1" height="1" fill="#00020f"/>
<rect x="13" y="22" width="2" height="1" fill="#2b3445"/>
<rect x="15" y="22" width="1" height="1" fill="#20273b"/>
<rect x="16" y="22" width="1" height="1" fill="#000008"/>
<rect x="17" y="22" width="1" height="1" fill="#181f31"/>
<rect x="18" y="22" width="1" height="1" fill="#2d3d4f"/>
<rect x="19" y="22" width="1" height="1" fill="#171d2f"/>
<rect x="20" y="22" width="1" height="1" fill="#2c3949"/>
<rect x="21" y="22" width="1" height="1" fill="#2e3a4e"/>
<rect x="1" y="23" width="1" height="1" fill="#151c2a"/>
<rect x="2" y="23" width="1" height="1" fill="#192030"/>
<rect x="3" y="23" width="1" height="1" fill="#222539"/>
<rect x="4" y="23" width="1" height="1" fill="#232a3f"/>
<rect x="5" y="23" width="1" height="1" fill="#0e1020"/>
<rect x="6" y="23" width="1" height="1" fill="#19192c"/>
<rect x="7" y="23" width="1" height="1" fill="#17192d"/>
<rect x="8" y="23" width="1" height="1" fill="#3c9196"/>
<rect x="9" y="23" width="1" height="1" fill="#19e9eb"/>
<rect x="10" y="23" width="1" height="1" fill="#2ef0f4"/>
<rect x="11" y="23" width="1" height="1" fill="#5f9ca0"/>
<rect x="12" y="23" width="1" height="1" fill="#010411"/>
<rect x="13" y="23" width="1" height="1" fill="#1f2638"/>
<rect x="14" y="23" width="1" height="1" fill="#22293b"/>
<rect x="15" y="23" width="1" height="1" fill="#101527"/>
<rect x="16" y="23" width="1" height="1" fill="#01000e"/>
<rect x="17" y="23" width="1" height="1" fill="#1a1e30"/>
<rect x="18" y="23" width="1" height="1" fill="#2b3547"/>
<rect x="19" y="23" width="1" height="1" fill="#324453"/>
<rect x="20" y="23" width="1" height="1" fill="#263344"/>
<rect x="21" y="23" width="1" height="1" fill="#1c2236"/>
<rect x="0" y="24" width="1" height="1" fill="#a1a1a5"/>
<rect x="1" y="24" width="1" height="1" fill="#293648"/>
<rect x="2" y="24" width="1" height="1" fill="#324354"/>
<rect x="3" y="24" width="1" height="1" fill="#22273b"/>
<rect x="4" y="24" width="1" height="1" fill="#080a1f"/>
<rect x="5" y="24" width="1" height="1" fill="#08061d"/>
<rect x="6" y="24" width="1" height="1" fill="#000110"/>
<rect x="7" y="24" width="1" height="1" fill="#17192f"/>
<rect x="8" y="24" width="1" height="1" fill="#3a9098"/>
<rect x="9" y="24" width="1" height="1" fill="#15eae9"/>
<rect x="10" y="24" width="1" height="1" fill="#10eff5"/>
<rect x="11" y="24" width="1" height="1" fill="#5c9c9e"/>
<rect x="12" y="24" width="1" height="1" fill="#020512"/>
<rect x="13" y="24" width="2" height="1" fill="#15182b"/>
<rect x="15" y="24" width="1" height="1" fill="#16182e"/>
<rect x="16" y="24" width="1" height="1" fill="#0c0c1c"/>
<rect x="17" y="24" width="1" height="1" fill="#0d1123"/>
<rect x="18" y="24" width="1" height="1" fill="#121828"/>
<rect x="19" y="24" width="1" height="1" fill="#2d3b4a"/>
<rect x="20" y="24" width="1" height="1" fill="#263443"/>
<rect x="21" y="24" width="1" height="1" fill="#1f273b"/>
<rect x="1" y="25" width="1" height="1" fill="#171d31"/>
<rect x="2" y="25" width="1" height="1" fill="#1f2c3b"/>
<rect x="3" y="25" width="1" height="1" fill="#232a3e"/>
<rect x="4" y="25" width="1" height="1" fill="#16192c"/>
<rect x="5" y="25" width="1" height="1" fill="#080817"/>
<rect x="6" y="25" width="1" height="1" fill="#000111"/>
<rect x="7" y="25" width="1" height="1" fill="#171d32"/>
<rect x="8" y="25" width="1" height="1" fill="#191f32"/>
<rect x="9" y="25" width="1" height="1" fill="#07353c"/>
<rect x="10" y="25" width="1" height="1" fill="#0b3d42"/>
<rect x="11" y="25" width="1" height="1" fill="#212938"/>
<rect x="12" y="25" width="1" height="1" fill="#435366"/>
<rect x="13" y="25" width="3" height="1" fill="#15172d"/>
<rect x="16" y="25" width="1" height="1" fill="#16172b"/>
<rect x="17" y="25" width="1" height="1" fill="#1d2434"/>
<rect x="18" y="25" width="1" height="1" fill="#1e2837"/>
<rect x="19" y="25" width="1" height="1" fill="#2b3747"/>
<rect x="20" y="25" width="1" height="1" fill="#2d3d4d"/>
<rect x="21" y="25" width="1" height="1" fill="#1a1f30"/>
<rect x="22" y="25" width="1" height="1" fill="#151722"/>
<rect x="1" y="26" width="1" height="1" fill="#080813"/>
<rect x="2" y="26" width="1" height="1" fill="#14172e"/>
<rect x="3" y="26" width="1" height="1" fill="#13152a"/>
<rect x="4" y="26" width="1" height="1" fill="#111420"/>
<rect x="5" y="26" width="1" height="1" fill="#14162a"/>
<rect x="6" y="26" width="1" height="1" fill="#141529"/>
<rect x="7" y="26" width="1" height="1" fill="#17192e"/>
<rect x="8" y="26" width="1" height="1" fill="#2d3240"/>
<rect x="9" y="26" width="1" height="1" fill="#3d4d5b"/>
<rect x="10" y="26" width="1" height="1" fill="#425568"/>
<rect x="11" y="26" width="1" height="1" fill="#2a3646"/>
<rect x="12" y="26" width="1" height="1" fill="#536274"/>
<rect x="13" y="26" width="1" height="1" fill="#17192d"/>
<rect x="14" y="26" width="1" height="1" fill="#17182d"/>
<rect x="15" y="26" width="1" height="1" fill="#232a3c"/>
<rect x="16" y="26" width="1" height="1" fill="#141427"/>
<rect x="17" y="26" width="1" height="1" fill="#22273a"/>
<rect x="18" y="26" width="1" height="1" fill="#2c3646"/>
<rect x="19" y="26" width="1" height="1" fill="#2b3746"/>
<rect x="20" y="26" width="1" height="1" fill="#2a3142"/>
<rect x="21" y="26" width="1" height="1" fill="#090d1e"/>
<rect x="22" y="26" width="1" height="1" fill="#23283e"/>
<rect x="23" y="26" width="1" height="1" fill="#595962"/>
<rect x="2" y="27" width="1" height="1" fill="#020109"/>
<rect x="3" y="27" width="1" height="1" fill="#131627"/>
<rect x="4" y="27" width="1" height="1" fill="#15182b"/>
<rect x="5" y="27" width="1" height="1" fill="#0c0d1d"/>
<rect x="6" y="27" width="1" height="1" fill="#181c32"/>
<rect x="7" y="27" width="1" height="1" fill="#12172a"/>
<rect x="8" y="27" width="1" height="1" fill="#090b19"/>
<rect x="9" y="27" width="1" height="1" fill="#273345"/>
<rect x="10" y="27" width="1" height="1" fill="#587781"/>
<rect x="11" y="27" width="1" height="1" fill="#080a1c"/>
<rect x="12" y="27" width="1" height="1" fill="#111323"/>
<rect x="13" y="27" width="1" height="1" fill="#16182c"/>
<rect x="14" y="27" width="1" height="1" fill="#202739"/>
<rect x="15" y="27" width="1" height="1" fill="#212639"/>
<rect x="16" y="27" width="1" height="1" fill="#12172c"/>
<rect x="17" y="27" width="1" height="1" fill="#000213"/>
<rect x="18" y="27" width="1" height="1" fill="#15182b"/>
<rect x="19" y="27" width="1" height="1" fill="#16172b"/>
<rect x="20" y="27" width="1" height="1" fill="#15182b"/>
<rect x="21" y="27" width="1" height="1" fill="#2d3548"/>
<rect x="22" y="27" width="1" height="1" fill="#313f50"/>
<rect x="23" y="27" width="1" height="1" fill="#5a616a"/>
<rect x="3" y="28" width="1" height="1" fill="#03040f"/>
<rect x="4" y="28" width="1" height="1" fill="#181a30"/>
<rect x="5" y="28" width="1" height="1" fill="#08091a"/>
<rect x="6" y="28" width="1" height="1" fill="#12162a"/>
<rect x="7" y="28" width="1" height="1" fill="#252e3d"/>
<rect x="8" y="28" width="1" height="1" fill="#16172c"/>
<rect x="9" y="28" width="1" height="1" fill="#272d3d"/>
<rect x="10" y="28" width="1" height="1" fill="#415464"/>
<rect x="11" y="28" width="1" height="1" fill="#111228"/>
<rect x="12" y="28" width="1" height="1" fill="#13172a"/>
<rect x="13" y="28" width="1" height="1" fill="#22293b"/>
<rect x="14" y="28" width="1" height="1" fill="#2a3143"/>
<rect x="15" y="28" width="1" height="1" fill="#131a2e"/>
<rect x="16" y="28" width="1" height="1" fill="#14182c"/>
<rect x="17" y="28" width="1" height="1" fill="#0c0d1d"/>
<rect x="18" y="28" width="1" height="1" fill="#0f0f1f"/>
<rect x="19" y="28" width="1" height="1" fill="#15172c"/>
<rect x="20" y="28" width="1" height="1" fill="#15172d"/>
<rect x="21" y="28" width="1" height="1" fill="#2b3445"/>
<rect x="22" y="28" width="1" height="1" fill="#2f3c4a"/>
<rect x="23" y="28" width="1" height="1" fill="#50535c"/>
<rect x="5" y="29" width="1" height="1" fill="#151628"/>
<rect x="6" y="29" width="1" height="1" fill="#212639"/>
<rect x="7" y="29" width="1" height="1" fill="#1c2437"/>
<rect x="8" y="29" width="1" height="1" fill="#38485b"/>
<rect x="9" y="29" width="1" height="1" fill="#1e2036"/>
<rect x="10" y="29" width="1" height="1" fill="#1b1d32"/>
<rect x="11" y="29" width="1" height="1" fill="#1b2236"/>
<rect x="12" y="29" width="1" height="1" fill="#293749"/>
<rect x="13" y="29" width="1" height="1" fill="#282f41"/>
<rect x="14" y="29" width="1" height="1" fill="#171c2f"/>
<rect x="15" y="29" width="1" height="1" fill="#283142"/>
<rect x="16" y="29" width="1" height="1" fill="#15172b"/>
<rect x="17" y="29" width="1" height="1" fill="#16192c"/>
<rect x="18" y="29" width="1" height="1" fill="#010213"/>
<rect x="19" y="29" width="1" height="1" fill="#17182d"/>
<rect x="20" y="29" width="1" height="1" fill="#15182c"/>
<rect x="21" y="29" width="1" height="1" fill="#16192c"/>
<rect x="22" y="29" width="1" height="1" fill="#131323"/>
<rect x="23" y="29" width="1" height="1" fill="#545660"/>
<rect x="4" y="30" width="1" height="1" fill="#01000b"/>
<rect x="5" y="30" width="1" height="1" fill="#252d3d"/>
<rect x="6" y="30" width="1" height="1" fill="#283243"/>
<rect x="7" y="30" width="1" height="1" fill="#263246"/>
<rect x="8" y="30" width="1" height="1" fill="#272f41"/>
<rect x="9" y="30" width="1" height="1" fill="#232a3b"/>
<rect x="10" y="30" width="1" height="1" fill="#242e3c"/>
<rect x="11" y="30" width="1" height="1" fill="#252d3e"/>
<rect x="12" y="30" width="1" height="1" fill="#273044"/>
<rect x="13" y="30" width="1" height="1" fill="#293243"/>
<rect x="14" y="30" width="2" height="1" fill="#283142"/>
<rect x="16" y="30" width="1" height="1" fill="#293042"/>
<rect x="17" y="30" width="1" height="1" fill="#16182c"/>
<rect x="18" y="30" width="1" height="1" fill="#17192f"/>
<rect x="19" y="30" width="1" height="1" fill="#020113"/>
<rect x="20" y="30" width="1" height="1" fill="#090b18"/>
<rect x="21" y="30" width="1" height="1" fill="#000111"/>
<rect x="22" y="30" width="1" height="1" fill="#151629"/>
<rect x="23" y="30" width="1" height="1" fill="#676f78"/>
<rect x="4" y="31" width="1" height="1" fill="#181a2e"/>
<rect x="5" y="31" width="1" height="1" fill="#283142"/>
<rect x="6" y="31" width="1" height="1" fill="#293042"/>
<rect x="7" y="31" width="1" height="1" fill="#364a5e"/>
<rect x="8" y="31" width="1" height="1" fill="#334559"/>
<rect x="9" y="31" width="1" height="1" fill="#1c2438"/>
<rect x="10" y="31" width="1" height="1" fill="#282e3f"/>
<rect x="11" y="31" width="1" height="1" fill="#253041"/>
<rect x="12" y="31" width="1" height="1" fill="#2b3949"/>
<rect x="13" y="31" width="1" height="1" fill="#293042"/>
<rect x="14" y="31" width="3" height="1" fill="#283142"/>
<rect x="17" y="31" width="1" height="1" fill="#16192c"/>
<rect x="18" y="31" width="1" height="1" fill="#19182d"/>
<rect x="19" y="31" width="1" height="1" fill="#050518"/>
<rect x="20" y="31" width="1" height="1" fill="#01040f"/>
<rect x="21" y="31" width="1" height="1" fill="#15182b"/>
<rect x="22" y="31" width="1" height="1" fill="#16192d"/>
<rect x="23" y="31" width="1" height="1" fill="#545663"/>
<rect x="3" y="32" width="1" height="1" fill="#151427"/>
<rect x="4" y="32" width="1" height="1" fill="#283040"/>
<rect x="5" y="32" width="1" height="1" fill="#283141"/>
<rect x="6" y="32" width="1" height="1" fill="#283042"/>
<rect x="7" y="32" width="1" height="1" fill="#27303f"/>
<rect x="8" y="32" width="1" height="1" fill="#25303f"/>
<rect x="9" y="32" width="1" height="1" fill="#1b2436"/>
<rect x="10" y="32" width="1" height="1" fill="#2d3d4d"/>
<rect x="11" y="32" width="1" height="1" fill="#283546"/>
<rect x="12" y="32" width="1" height="1" fill="#283142"/>
<rect x="13" y="32" width="1" height="1" fill="#292f40"/>
<rect x="14" y="32" width="1" height="1" fill="#293241"/>
<rect x="15" y="32" width="1" height="1" fill="#283042"/>
<rect x="16" y="32" width="1" height="1" fill="#273142"/>
<rect x="17" y="32" width="1" height="1" fill="#14182b"/>
<rect x="18" y="32" width="1" height="1" fill="#131927"/>
<rect x="19" y="32" width="1" height="1" fill="#5a2561"/>
<rect x="20" y="32" width="1" height="1" fill="#03020f"/>
<rect x="21" y="32" width="1" height="1" fill="#040414"/>
<rect x="22" y="32" width="1" height="1" fill="#0c0a1f"/>
<rect x="23" y="32" width="1" height="1" fill="#464650"/>
<rect x="2" y="33" width="1" height="1" fill="#080812"/>
<rect x="3" y="33" width="1" height="1" fill="#192030"/>
<rect x="4" y="33" width="1" height="1" fill="#282f41"/>
<rect x="5" y="33" width="1" height="1" fill="#2e3a4a"/>
<rect x="6" y="33" width="1" height="1" fill="#293042"/>
<rect x="7" y="33" width="1" height="1" fill="#283140"/>
<rect x="8" y="33" width="1" height="1" fill="#27303f"/>
<rect x="9" y="33" width="1" height="1" fill="#282f40"/>
<rect x="10" y="33" width="1" height="1" fill="#2a3141"/>
<rect x="11" y="33" width="1" height="1" fill="#293040"/>
<rect x="12" y="33" width="1" height="1" fill="#283140"/>
<rect x="13" y="33" width="1" height="1" fill="#283343"/>
<rect x="14" y="33" width="1" height="1" fill="#293243"/>
<rect x="15" y="33" width="1" height="1" fill="#2a3143"/>
<rect x="16" y="33" width="1" height="1" fill="#2e3949"/>
<rect x="17" y="33" width="1" height="1" fill="#181d30"/>
<rect x="18" y="33" width="1" height="1" fill="#120820"/>
<rect x="19" y="33" width="1" height="1" fill="#14182b"/>
<rect x="20" y="33" width="1" height="1" fill="#16172c"/>
<rect x="22" y="33" width="1" height="1" fill="#140722"/>
<rect x="23" y="33" width="1" height="1" fill="#695372"/>
<rect x="1" y="34" width="1" height="1" fill="#0b0c1d"/>
<rect x="2" y="34" width="1" height="1" fill="#161a2b"/>
<rect x="3" y="34" width="1" height="1" fill="#283140"/>
<rect x="4" y="34" width="1" height="1" fill="#25303f"/>
<rect x="5" y="34" width="1" height="1" fill="#283243"/>
<rect x="6" y="34" width="1" height="1" fill="#293040"/>
<rect x="7" y="34" width="1" height="1" fill="#2a3141"/>
<rect x="8" y="34" width="1" height="1" fill="#2a3240"/>
<rect x="9" y="34" width="1" height="1" fill="#2b3141"/>
<rect x="10" y="34" width="2" height="1" fill="#293243"/>
<rect x="12" y="34" width="1" height="1" fill="#293143"/>
<rect x="13" y="34" width="1" height="1" fill="#374c5e"/>
<rect x="14" y="34" width="1" height="1" fill="#283041"/>
<rect x="15" y="34" width="1" height="1" fill="#283142"/>
<rect x="16" y="34" width="1" height="1" fill="#273141"/>
<rect x="17" y="34" width="1" height="1" fill="#101327"/>
<rect x="18" y="34" width="1" height="1" fill="#150729"/>
<rect x="19" y="34" width="1" height="1" fill="#16192d"/>
<rect x="20" y="34" width="1" height="1" fill="#15182b"/>
<rect x="23" y="34" width="1" height="1" fill="#626262"/>
<rect x="0" y="35" width="1" height="1" fill="#0d0d1a"/>
<rect x="1" y="35" width="1" height="1" fill="#14182c"/>
<rect x="2" y="35" width="1" height="1" fill="#273343"/>
<rect x="3" y="35" width="1" height="1" fill="#2b3343"/>
<rect x="4" y="35" width="1" height="1" fill="#374858"/>
<rect x="5" y="35" width="2" height="1" fill="#283040"/>
<rect x="7" y="35" width="1" height="1" fill="#293243"/>
<rect x="8" y="35" width="1" height="1" fill="#121726"/>
<rect x="9" y="35" width="1" height="1" fill="#2a3141"/>
<rect x="10" y="35" width="2" height="1" fill="#293143"/>
<rect x="12" y="35" width="1" height="1" fill="#2a3142"/>
<rect x="13" y="35" width="1" height="1" fill="#324453"/>
<rect x="14" y="35" width="1" height="1" fill="#283040"/>
<rect x="15" y="35" width="1" height="1" fill="#283141"/>
<rect x="16" y="35" width="1" height="1" fill="#2e4051"/>
<rect x="17" y="35" width="1" height="1" fill="#293042"/>
<rect x="18" y="35" width="1" height="1" fill="#1a1d33"/>
<rect x="19" y="35" width="1" height="1" fill="#16182d"/>
<rect x="20" y="35" width="1" height="1" fill="#14172a"/>
<rect x="21" y="35" width="1" height="1" fill="#05050f"/>
<rect x="0" y="36" width="1" height="1" fill="#141528"/>
<rect x="1" y="36" width="1" height="1" fill="#283042"/>
<rect x="2" y="36" width="1" height="1" fill="#293243"/>
<rect x="3" y="36" width="1" height="1" fill="#3c4e5f"/>
<rect x="4" y="36" width="1" height="1" fill="#273142"/>
<rect x="5" y="36" width="1" height="1" fill="#282f3f"/>
<rect x="6" y="36" width="1" height="1" fill="#283140"/>
<rect x="7" y="36" width="1" height="1" fill="#293143"/>
<rect x="8" y="36" width="1" height="1" fill="#000011"/>
<rect x="9" y="36" width="1" height="1" fill="#293040"/>
<rect x="10" y="36" width="1" height="1" fill="#2a3141"/>
<rect x="11" y="36" width="1" height="1" fill="#2b3242"/>
<rect x="12" y="36" width="1" height="1" fill="#2a3242"/>
<rect x="13" y="36" width="1" height="1" fill="#283242"/>
<rect x="14" y="36" width="1" height="1" fill="#283140"/>
<rect x="15" y="36" width="1" height="1" fill="#293241"/>
<rect x="16" y="36" width="1" height="1" fill="#314253"/>
<rect x="17" y="36" width="1" height="1" fill="#273142"/>
<rect x="18" y="36" width="1" height="1" fill="#292f42"/>
<rect x="19" y="36" width="2" height="1" fill="#16192c"/>
<rect x="21" y="36" width="1" height="1" fill="#17182d"/>
<rect x="0" y="37" width="1" height="1" fill="#2a3443"/>
<rect x="1" y="37" width="1" height="1" fill="#293142"/>
<rect x="2" y="37" width="1" height="1" fill="#2c3b4c"/>
<rect x="3" y="37" width="1" height="1" fill="#283243"/>
<rect x="4" y="37" width="2" height="1" fill="#283140"/>
<rect x="6" y="37" width="1" height="1" fill="#293241"/>
<rect x="7" y="37" width="1" height="1" fill="#1e2031"/>
<rect x="8" y="37" width="1" height="1" fill="#010112"/>
<rect x="9" y="37" width="1" height="1" fill="#2a3142"/>
<rect x="10" y="37" width="1" height="1" fill="#2a3141"/>
<rect x="11" y="37" width="1" height="1" fill="#2b3242"/>
<rect x="12" y="37" width="1" height="1" fill="#293243"/>
<rect x="13" y="37" width="1" height="1" fill="#283142"/>
<rect x="14" y="37" width="1" height="1" fill="#283140"/>
<rect x="15" y="37" width="1" height="1" fill="#293241"/>
<rect x="16" y="37" width="1" height="1" fill="#324353"/>
<rect x="17" y="37" width="1" height="1" fill="#2b3647"/>
<rect x="18" y="37" width="1" height="1" fill="#272f41"/>
<rect x="19" y="37" width="2" height="1" fill="#16192c"/>
<rect x="21" y="37" width="1" height="1" fill="#16182a"/>
<rect x="22" y="37" width="1" height="1" fill="#4c4c50"/>
<rect x="0" y="38" width="1" height="1" fill="#2a3443"/>
<rect x="1" y="38" width="1" height="1" fill="#2a3548"/>
<rect x="2" y="38" width="1" height="1" fill="#3b4c5e"/>
<rect x="3" y="38" width="1" height="1" fill="#292e3e"/>
<rect x="4" y="38" width="1" height="1" fill="#283140"/>
<rect x="5" y="38" width="1" height="1" fill="#293241"/>
<rect x="6" y="38" width="1" height="1" fill="#2a3244"/>
<rect x="7" y="38" width="1" height="1" fill="#050516"/>
<rect x="8" y="38" width="1" height="1" fill="#0f1120"/>
<rect x="9" y="38" width="1" height="1" fill="#2a3243"/>
<rect x="10" y="38" width="1" height="1" fill="#293141"/>
<rect x="11" y="38" width="1" height="1" fill="#2a3242"/>
<rect x="12" y="38" width="1" height="1" fill="#293343"/>
<rect x="13" y="38" width="1" height="1" fill="#283141"/>
<rect x="14" y="38" width="2" height="1" fill="#293241"/>
<rect x="16" y="38" width="1" height="1" fill="#324453"/>
<rect x="17" y="38" width="1" height="1" fill="#293748"/>
<rect x="18" y="38" width="1" height="1" fill="#283142"/>
<rect x="19" y="38" width="1" height="1" fill="#15192c"/>
<rect x="20" y="38" width="1" height="1" fill="#16192c"/>
<rect x="21" y="38" width="1" height="1" fill="#151929"/>
<rect x="22" y="38" width="1" height="1" fill="#0b0b16"/>
<rect x="0" y="39" width="1" height="1" fill="#2d3c4c"/>
<rect x="1" y="39" width="1" height="1" fill="#304252"/>
<rect x="2" y="39" width="1" height="1" fill="#111f31"/>
<rect x="3" y="39" width="1" height="1" fill="#293444"/>
<rect x="4" y="39" width="1" height="1" fill="#293241"/>
<rect x="5" y="39" width="1" height="1" fill="#283140"/>
<rect x="6" y="39" width="1" height="1" fill="#161a2b"/>
<rect x="7" y="39" width="1" height="1" fill="#121426"/>
<rect x="8" y="39" width="1" height="1" fill="#1b202d"/>
<rect x="9" y="39" width="1" height="1" fill="#293243"/>
<rect x="10" y="39" width="1" height="1" fill="#2a3344"/>
<rect x="11" y="39" width="1" height="1" fill="#293243"/>
<rect x="12" y="39" width="1" height="1" fill="#2e3c4d"/>
<rect x="13" y="39" width="2" height="1" fill="#293241"/>
<rect x="15" y="39" width="1" height="1" fill="#293243"/>
<rect x="16" y="39" width="1" height="1" fill="#334253"/>
<rect x="17" y="39" width="1" height="1" fill="#3a4c5e"/>
<rect x="18" y="39" width="1" height="1" fill="#293243"/>
<rect x="19" y="39" width="1" height="1" fill="#14182b"/>
<rect x="20" y="39" width="2" height="1" fill="#16192c"/>
<rect x="22" y="39" width="1" height="1" fill="#15172b"/>
<rect x="0" y="40" width="1" height="1" fill="#00000d"/>
<rect x="1" y="40" width="1" height="1" fill="#00000e"/>
<rect x="2" y="40" width="1" height="1" fill="#010214"/>
<rect x="3" y="40" width="1" height="1" fill="#32404f"/>
<rect x="4" y="40" width="1" height="1" fill="#3b485a"/>
<rect x="5" y="40" width="1" height="1" fill="#0f1726"/>
<rect x="6" y="40" width="1" height="1" fill="#121222"/>
<rect x="7" y="40" width="1" height="1" fill="#16162d"/>
<rect x="8" y="40" width="1" height="1" fill="#29303f"/>
<rect x="9" y="40" width="1" height="1" fill="#293241"/>
<rect x="10" y="40" width="1" height="1" fill="#2a3344"/>
<rect x="11" y="40" width="1" height="1" fill="#293243"/>
<rect x="12" y="40" width="1" height="1" fill="#364759"/>
<rect x="13" y="40" width="2" height="1" fill="#293243"/>
<rect x="15" y="40" width="1" height="1" fill="#2a3142"/>
<rect x="16" y="40" width="1" height="1" fill="#324353"/>
<rect x="17" y="40" width="1" height="1" fill="#394c5c"/>
<rect x="18" y="40" width="1" height="1" fill="#283142"/>
<rect x="19" y="40" width="1" height="1" fill="#282f41"/>
<rect x="20" y="40" width="2" height="1" fill="#15182b"/>
<rect x="22" y="40" width="1" height="1" fill="#16182d"/>
<rect x="23" y="40" width="1" height="1" fill="#525157"/>
<rect x="0" y="41" width="1" height="1" fill="#010014"/>
<rect x="1" y="41" width="1" height="1" fill="#010009"/>
<rect x="4" y="41" width="1" height="1" fill="#252530"/>
<rect x="5" y="41" width="1" height="1" fill="#010113"/>
<rect x="6" y="41" width="1" height="1" fill="#141328"/>
<rect x="7" y="41" width="1" height="1" fill="#151227"/>
<rect x="8" y="41" width="1" height="1" fill="#1b2737"/>
<rect x="9" y="41" width="1" height="1" fill="#0e182a"/>
<rect x="10" y="41" width="1" height="1" fill="#101b2d"/>
<rect x="11" y="41" width="1" height="1" fill="#1b2537"/>
<rect x="12" y="41" width="1" height="1" fill="#293045"/>
<rect x="13" y="41" width="1" height="1" fill="#283243"/>
<rect x="14" y="41" width="1" height="1" fill="#283143"/>
<rect x="15" y="41" width="1" height="1" fill="#2a3242"/>
<rect x="16" y="41" width="1" height="1" fill="#384b5c"/>
<rect x="17" y="41" width="1" height="1" fill="#3a4b5d"/>
<rect x="18" y="41" width="1" height="1" fill="#283142"/>
<rect x="19" y="41" width="1" height="1" fill="#292f41"/>
<rect x="20" y="41" width="1" height="1" fill="#15172b"/>
<rect x="21" y="41" width="2" height="1" fill="#15182b"/>
<rect x="23" y="41" width="1" height="1" fill="#45454e"/>
<rect x="0" y="42" width="1" height="1" fill="#000113"/>
<rect x="4" y="42" width="1" height="1" fill="#0f0e14"/>
<rect x="5" y="42" width="1" height="1" fill="#050619"/>
<rect x="6" y="42" width="1" height="1" fill="#141529"/>
<rect x="7" y="42" width="1" height="1" fill="#100f23"/>
<rect x="8" y="42" width="1" height="1" fill="#010010"/>
<rect x="9" y="42" width="1" height="1" fill="#01000f"/>
<rect x="10" y="42" width="1" height="1" fill="#020011"/>
<rect x="11" y="42" width="1" height="1" fill="#010317"/>
<rect x="12" y="42" width="1" height="1" fill="#3f4f63"/>
<rect x="13" y="42" width="1" height="1" fill="#354958"/>
<rect x="14" y="42" width="1" height="1" fill="#354959"/>
<rect x="15" y="42" width="1" height="1" fill="#384b5c"/>
<rect x="16" y="42" width="1" height="1" fill="#10192b"/>
<rect x="17" y="42" width="1" height="1" fill="#161f30"/>
<rect x="18" y="42" width="1" height="1" fill="#262d41"/>
<rect x="19" y="42" width="1" height="1" fill="#2a2f43"/>
<rect x="20" y="42" width="1" height="1" fill="#15172b"/>
<rect x="21" y="42" width="1" height="1" fill="#15182b"/>
<rect x="22" y="42" width="1" height="1" fill="#17192c"/>
<rect x="23" y="42" width="1" height="1" fill="#4c4d59"/>
<rect x="4" y="43" width="1" height="1" fill="#050511"/>
<rect x="5" y="43" width="1" height="1" fill="#0a091c"/>
<rect x="6" y="43" width="3" height="1" fill="#141529"/>
<rect x="9" y="43" width="1" height="1" fill="#14152b"/>
<rect x="10" y="43" width="1" height="1" fill="#17152c"/>
<rect x="11" y="43" width="1" height="1" fill="#01000d"/>
<rect x="12" y="43" width="1" height="1" fill="#01000a"/>
<rect x="13" y="43" width="1" height="1" fill="#0d0c1b"/>
<rect x="14" y="43" width="1" height="1" fill="#0e0d1c"/>
<rect x="15" y="43" width="1" height="1" fill="#020213"/>
<rect x="16" y="43" width="1" height="1" fill="#000111"/>
<rect x="17" y="43" width="1" height="1" fill="#050717"/>
<rect x="18" y="43" width="1" height="1" fill="#2f3a4a"/>
<rect x="19" y="43" width="1" height="1" fill="#333b4e"/>
<rect x="20" y="43" width="1" height="1" fill="#101227"/>
<rect x="21" y="43" width="1" height="1" fill="#020313"/>
<rect x="22" y="43" width="1" height="1" fill="#15162b"/>
<rect x="23" y="43" width="1" height="1" fill="#4b4c57"/>
<rect x="3" y="44" width="1" height="1" fill="#020208"/>
<rect x="4" y="44" width="1" height="1" fill="#292a35"/>
<rect x="5" y="44" width="1" height="1" fill="#121224"/>
<rect x="6" y="44" width="2" height="1" fill="#141529"/>
<rect x="8" y="44" width="1" height="1" fill="#131428"/>
<rect x="9" y="44" width="1" height="1" fill="#111225"/>
<rect x="10" y="44" width="1" height="1" fill="#0a081b"/>
<rect x="11" y="44" width="1" height="1" fill="#02020b"/>
<rect x="12" y="44" width="1" height="1" fill="#444447"/>
<rect x="13" y="44" width="1" height="1" fill="#141428"/>
<rect x="14" y="44" width="1" height="1" fill="#141328"/>
<rect x="15" y="44" width="1" height="1" fill="#131529"/>
<rect x="16" y="44" width="1" height="1" fill="#17152b"/>
<rect x="17" y="44" width="1" height="1" fill="#090a1e"/>
<rect x="18" y="44" width="1" height="1" fill="#0b0b1f"/>
<rect x="19" y="44" width="1" height="1" fill="#01010e"/>
<rect x="20" y="44" width="1" height="1" fill="#090913"/>
<rect x="21" y="44" width="1" height="1" fill="#02020f"/>
<rect x="22" y="44" width="1" height="1" fill="#101122"/>
<rect x="23" y="44" width="1" height="1" fill="#464750"/>
<rect x="3" y="45" width="1" height="1" fill="#2e2e31"/>
<rect x="4" y="45" width="1" height="1" fill="#282b32"/>
<rect x="5" y="45" width="1" height="1" fill="#1a1d2e"/>
<rect x="6" y="45" width="1" height="1" fill="#28303c"/>
<rect x="7" y="45" width="1" height="1" fill="#141529"/>
<rect x="8" y="45" width="1" height="1" fill="#0a0b1e"/>
<rect x="9" y="45" width="1" height="1" fill="#16172b"/>
<rect x="10" y="45" width="1" height="1" fill="#161525"/>
<rect x="13" y="45" width="1" height="1" fill="#17172b"/>
<rect x="14" y="45" width="1" height="1" fill="#131629"/>
<rect x="15" y="45" width="1" height="1" fill="#222437"/>
<rect x="16" y="45" width="1" height="1" fill="#141427"/>
<rect x="17" y="45" width="1" height="1" fill="#1b1a2b"/>
<rect x="18" y="45" width="1" height="1" fill="#21293a"/>
<rect x="19" y="45" width="1" height="1" fill="#26253b"/>
<rect x="20" y="45" width="1" height="1" fill="#070b18"/>
<rect x="3" y="46" width="1" height="1" fill="#05060d"/>
<rect x="4" y="46" width="1" height="1" fill="#0c0e19"/>
<rect x="5" y="46" width="1" height="1" fill="#202735"/>
<rect x="6" y="46" width="1" height="1" fill="#141728"/>
<rect x="7" y="46" width="1" height="1" fill="#151527"/>
<rect x="8" y="46" width="1" height="1" fill="#14162a"/>
<rect x="9" y="46" width="1" height="1" fill="#16172b"/>
<rect x="10" y="46" width="1" height="1" fill="#01010c"/>
<rect x="13" y="46" width="1" height="1" fill="#242638"/>
<rect x="14" y="46" width="1" height="1" fill="#181c30"/>
<rect x="15" y="46" width="1" height="1" fill="#2d3d4a"/>
<rect x="16" y="46" width="1" height="1" fill="#171d2b"/>
<rect x="17" y="46" width="1" height="1" fill="#1f1f2d"/>
<rect x="18" y="46" width="1" height="1" fill="#25103d"/>
<rect x="19" y="46" width="1" height="1" fill="#4f3163"/>
<rect x="20" y="46" width="1" height="1" fill="#251435"/>
<rect x="3" y="47" width="1" height="1" fill="#303a43"/>
<rect x="4" y="47" width="1" height="1" fill="#0c0e1a"/>
<rect x="5" y="47" width="1" height="1" fill="#171e2c"/>
<rect x="6" y="47" width="1" height="1" fill="#1c1f2f"/>
<rect x="7" y="47" width="1" height="1" fill="#222634"/>
<rect x="8" y="47" width="1" height="1" fill="#0c0c1c"/>
<rect x="9" y="47" width="1" height="1" fill="#0c0d20"/>
<rect x="10" y="47" width="1" height="1" fill="#96969a"/>
<rect x="13" y="47" width="1" height="1" fill="#0b0b1d"/>
<rect x="14" y="47" width="1" height="1" fill="#232836"/>
<rect x="15" y="47" width="1" height="1" fill="#16172a"/>
<rect x="16" y="47" width="1" height="1" fill="#32404c"/>
<rect x="17" y="47" width="1" height="1" fill="#111320"/>
<rect x="18" y="47" width="1" height="1" fill="#2a6a6e"/>
<rect x="19" y="47" width="1" height="1" fill="#1e2637"/>
<rect x="20" y="47" width="1" height="1" fill="#070714"/>
<rect x="3" y="48" width="1" height="1" fill="#02030d"/>
<rect x="4" y="48" width="1" height="1" fill="#2b3743"/>
<rect x="5" y="48" width="1" height="1" fill="#34434e"/>
<rect x="6" y="48" width="1" height="1" fill="#34434d"/>
<rect x="7" y="48" width="1" height="1" fill="#374652"/>
<rect x="8" y="48" width="1" height="1" fill="#2a313e"/>
<rect x="9" y="48" width="1" height="1" fill="#1c1e2c"/>
<rect x="13" y="48" width="1" height="1" fill="#010006"/>
<rect x="14" y="48" width="1" height="1" fill="#1c2633"/>
<rect x="15" y="48" width="1" height="1" fill="#344753"/>
<rect x="16" y="48" width="1" height="1" fill="#2b3746"/>
<rect x="17" y="48" width="1" height="1" fill="#151824"/>
<rect x="18" y="48" width="1" height="1" fill="#266a6e"/>
<rect x="19" y="48" width="1" height="1" fill="#313f4d"/>
<rect x="20" y="48" width="1" height="1" fill="#17182a"/>
<rect x="3" y="49" width="1" height="1" fill="#1b1f25"/>
<rect x="4" y="49" width="1" height="1" fill="#2e3540"/>
<rect x="5" y="49" width="1" height="1" fill="#32434d"/>
<rect x="6" y="49" width="1" height="1" fill="#34434c"/>
<rect x="7" y="49" width="1" height="1" fill="#323d47"/>
<rect x="8" y="49" width="1" height="1" fill="#1b1e2d"/>
<rect x="9" y="49" width="1" height="1" fill="#02020e"/>
<rect x="13" y="49" width="1" height="1" fill="#a19fa3"/>
<rect x="14" y="49" width="1" height="1" fill="#272c3d"/>
<rect x="15" y="49" width="1" height="1" fill="#212a3b"/>
<rect x="16" y="49" width="1" height="1" fill="#334350"/>
<rect x="17" y="49" width="1" height="1" fill="#141622"/>
<rect x="18" y="49" width="1" height="1" fill="#29666d"/>
<rect x="19" y="49" width="1" height="1" fill="#324550"/>
<rect x="20" y="49" width="1" height="1" fill="#181b2c"/>
<rect x="3" y="50" width="1" height="1" fill="#0e0c1c"/>
<rect x="4" y="50" width="1" height="1" fill="#36414d"/>
<rect x="5" y="50" width="1" height="1" fill="#17162a"/>
<rect x="6" y="50" width="1" height="1" fill="#19182e"/>
<rect x="7" y="50" width="1" height="1" fill="#121423"/>
<rect x="8" y="50" width="1" height="1" fill="#191a2d"/>
<rect x="9" y="50" width="1" height="1" fill="#5d5e64"/>
<rect x="13" y="50" width="1" height="1" fill="#090a12"/>
<rect x="14" y="50" width="1" height="1" fill="#31414e"/>
<rect x="15" y="50" width="1" height="1" fill="#3b4f5a"/>
<rect x="16" y="50" width="1" height="1" fill="#3a4b57"/>
<rect x="17" y="50" width="1" height="1" fill="#212737"/>
<rect x="18" y="50" width="1" height="1" fill="#00020a"/>
<rect x="19" y="50" width="1" height="1" fill="#02010b"/>
<rect x="20" y="50" width="1" height="1" fill="#07060b"/>
<rect x="2" y="51" width="1" height="1" fill="#46454b"/>
<rect x="3" y="51" width="1" height="1" fill="#363e4b"/>
<rect x="4" y="51" width="1" height="1" fill="#090d1f"/>
<rect x="5" y="51" width="1" height="1" fill="#34474e"/>
<rect x="6" y="51" width="1" height="1" fill="#344750"/>
<rect x="7" y="51" width="1" height="1" fill="#292e3c"/>
<rect x="8" y="51" width="1" height="1" fill="#080812"/>
<rect x="13" y="51" width="1" height="1" fill="#0d101a"/>
<rect x="14" y="51" width="1" height="1" fill="#34424f"/>
<rect x="15" y="51" width="1" height="1" fill="#3d4f5b"/>
<rect x="16" y="51" width="1" height="1" fill="#323f4c"/>
<rect x="17" y="51" width="1" height="1" fill="#33414b"/>
<rect x="18" y="51" width="1" height="1" fill="#333d4b"/>
<rect x="19" y="51" width="1" height="1" fill="#1e2231"/>
<rect x="2" y="52" width="1" height="1" fill="#424146"/>
<rect x="3" y="52" width="1" height="1" fill="#252c3b"/>
<rect x="4" y="52" width="1" height="1" fill="#35414c"/>
<rect x="5" y="52" width="1" height="1" fill="#344552"/>
<rect x="6" y="52" width="1" height="1" fill="#36464f"/>
<rect x="7" y="52" width="1" height="1" fill="#2a3041"/>
<rect x="8" y="52" width="1" height="1" fill="#0b0b18"/>
<rect x="14" y="52" width="1" height="1" fill="#191a2a"/>
<rect x="15" y="52" width="1" height="1" fill="#313b49"/>
<rect x="16" y="52" width="1" height="1" fill="#32414c"/>
<rect x="17" y="52" width="1" height="1" fill="#293340"/>
<rect x="18" y="52" width="1" height="1" fill="#0a0a1c"/>
<rect x="19" y="52" width="1" height="1" fill="#282c3b"/>
<rect x="3" y="53" width="1" height="1" fill="#101016"/>
<rect x="4" y="53" width="1" height="1" fill="#111425"/>
<rect x="5" y="53" width="1" height="1" fill="#1e2631"/>
<rect x="6" y="53" width="1" height="1" fill="#151829"/>
<rect x="7" y="53" width="1" height="1" fill="#14172c"/>
<rect x="8" y="53" width="1" height="1" fill="#818284"/>
<rect x="14" y="53" width="1" height="1" fill="#1e1f32"/>
<rect x="15" y="53" width="1" height="1" fill="#131527"/>
<rect x="16" y="53" width="1" height="1" fill="#19202d"/>
<rect x="17" y="53" width="1" height="1" fill="#354550"/>
<rect x="18" y="53" width="1" height="1" fill="#384653"/>
<rect x="19" y="53" width="1" height="1" fill="#222936"/>
<rect x="20" y="53" width="1" height="1" fill="#5e5e63"/>
<rect x="3" y="54" width="1" height="1" fill="#080914"/>
<rect x="4" y="54" width="1" height="1" fill="#262e38"/>
<rect x="5" y="54" width="1" height="1" fill="#181c23"/>
<rect x="6" y="54" width="1" height="1" fill="#18172d"/>
<rect x="14" y="54" width="1" height="1" fill="#313946"/>
<rect x="15" y="54" width="1" height="1" fill="#3c4d5a"/>
<rect x="16" y="54" width="1" height="1" fill="#3b4e59"/>
<rect x="17" y="54" width="1" height="1" fill="#3b4d59"/>
<rect x="18" y="54" width="1" height="1" fill="#1e2535"/>
<rect x="19" y="54" width="1" height="1" fill="#202231"/>
<rect x="3" y="55" width="1" height="1" fill="#1d2231"/>
<rect x="4" y="55" width="1" height="1" fill="#101322"/>
<rect x="5" y="55" width="1" height="1" fill="#141824"/>
<rect x="6" y="55" width="1" height="1" fill="#0c0c1b"/>
<rect x="7" y="55" width="1" height="1" fill="#020207"/>
<rect x="14" y="55" width="1" height="1" fill="#37373b"/>
<rect x="15" y="55" width="1" height="1" fill="#101222"/>
<rect x="16" y="55" width="1" height="1" fill="#181c2d"/>
<rect x="17" y="55" width="1" height="1" fill="#161827"/>
<rect x="18" y="55" width="1" height="1" fill="#030210"/>
<rect x="19" y="55" width="1" height="1" fill="#818083"/>
<rect x="3" y="56" width="1" height="1" fill="#251e37"/>
<rect x="4" y="56" width="1" height="1" fill="#364351"/>
<rect x="5" y="56" width="1" height="1" fill="#36434e"/>
<rect x="6" y="56" width="1" height="1" fill="#1f2433"/>
<rect x="7" y="56" width="1" height="1" fill="#4d4c52"/>
<rect x="15" y="56" width="1" height="1" fill="#111325"/>
<rect x="16" y="56" width="1" height="1" fill="#29323b"/>
<rect x="17" y="56" width="1" height="1" fill="#22273a"/>
<rect x="18" y="56" width="1" height="1" fill="#242839"/>
<rect x="19" y="56" width="1" height="1" fill="#020204"/>
<rect x="3" y="57" width="1" height="1" fill="#2e1c3a"/>
<rect x="4" y="57" width="1" height="1" fill="#891995"/>
<rect x="5" y="57" width="1" height="1" fill="#921b9d"/>
<rect x="6" y="57" width="1" height="1" fill="#3f0d50"/>
<rect x="15" y="57" width="1" height="1" fill="#0c1825"/>
<rect x="16" y="57" width="1" height="1" fill="#0e1a24"/>
<rect x="17" y="57" width="1" height="1" fill="#101c21"/>
<rect x="18" y="57" width="1" height="1" fill="#61196b"/>
<rect x="19" y="57" width="1" height="1" fill="#3c5062"/>
<rect x="3" y="58" width="1" height="1" fill="#37a8ab"/>
<rect x="4" y="58" width="1" height="1" fill="#249ca4"/>
<rect x="5" y="58" width="1" height="1" fill="#2a9397"/>
<rect x="6" y="58" width="1" height="1" fill="#193345"/>
<rect x="7" y="58" width="1" height="1" fill="#4f5055"/>
<rect x="15" y="58" width="1" height="1" fill="#333947"/>
<rect x="16" y="58" width="1" height="1" fill="#353949"/>
<rect x="17" y="58" width="1" height="1" fill="#282c3d"/>
<rect x="18" y="58" width="1" height="1" fill="#8c2c98"/>
<rect x="19" y="58" width="1" height="1" fill="#445160"/>
<rect x="2" y="59" width="1" height="1" fill="#5a5861"/>
<rect x="3" y="59" width="1" height="1" fill="#31394a"/>
<rect x="4" y="59" width="1" height="1" fill="#323b45"/>
<rect x="5" y="59" width="1" height="1" fill="#323a46"/>
<rect x="6" y="59" width="1" height="1" fill="#21222e"/>
<rect x="7" y="59" width="1" height="1" fill="#070713"/>
<rect x="15" y="59" width="1" height="1" fill="#181227"/>
<rect x="16" y="59" width="1" height="1" fill="#261a36"/>
<rect x="17" y="59" width="1" height="1" fill="#302d47"/>
<rect x="18" y="59" width="1" height="1" fill="#35404c"/>
<rect x="19" y="59" width="1" height="1" fill="#0e2531"/>
<rect x="20" y="59" width="1" height="1" fill="#060409"/>
<rect x="2" y="60" width="1" height="1" fill="#565559"/>
<rect x="3" y="60" width="1" height="1" fill="#1d6269"/>
<rect x="4" y="60" width="1" height="1" fill="#1d696d"/>
<rect x="5" y="60" width="1" height="1" fill="#1c686c"/>
<rect x="6" y="60" width="1" height="1" fill="#1c4449"/>
<rect x="7" y="60" width="1" height="1" fill="#10131c"/>
<rect x="15" y="60" width="1" height="1" fill="#080f21"/>
<rect x="16" y="60" width="1" height="1" fill="#296e76"/>
<rect x="17" y="60" width="1" height="1" fill="#25eceb"/>
<rect x="18" y="60" width="1" height="1" fill="#2fe1e2"/>
<rect x="19" y="60" width="1" height="1" fill="#373c4a"/>
<rect x="20" y="60" width="1" height="1" fill="#0c0f1f"/>
<rect x="21" y="60" width="1" height="1" fill="#4e8582"/>
<rect x="22" y="60" width="1" height="1" fill="#05070f"/>
<rect x="3" y="61" width="1" height="1" fill="#3d3f4c"/>
<rect x="4" y="61" width="1" height="1" fill="#3e414c"/>
<rect x="5" y="61" width="1" height="1" fill="#414453"/>
<rect x="6" y="61" width="1" height="1" fill="#090917"/>
<rect x="15" y="61" width="1" height="1" fill="#2a3142"/>
<rect x="16" y="61" width="1" height="1" fill="#293242"/>
<rect x="17" y="61" width="1" height="1" fill="#101c2e"/>
<rect x="18" y="61" width="1" height="1" fill="#31d8dc"/>
<rect x="19" y="61" width="1" height="1" fill="#b321d1"/>
<rect x="20" y="61" width="1" height="1" fill="#3a4454"/>
<rect x="21" y="61" width="1" height="1" fill="#101828"/>
<rect x="22" y="61" width="1" height="1" fill="#2c3146"/>
<rect x="23" y="61" width="1" height="1" fill="#45474f"/>
<rect x="14" y="62" width="1" height="1" fill="#04000b"/>
<rect x="15" y="62" width="1" height="1" fill="#3cc4c5"/>
<rect x="16" y="62" width="1" height="1" fill="#091620"/>
<rect x="17" y="62" width="1" height="1" fill="#091d28"/>
<rect x="18" y="62" width="1" height="1" fill="#39989b"/>
<rect x="19" y="62" width="1" height="1" fill="#3fa8ad"/>
<rect x="20" y="62" width="1" height="1" fill="#45acb0"/>
<rect x="21" y="62" width="1" height="1" fill="#4abdb9"/>
<rect x="22" y="62" width="1" height="1" fill="#328387"/>
<rect x="23" y="62" width="1" height="1" fill="#40444d"/>
<rect x="14" y="63" width="1" height="1" fill="#979799"/>
<rect x="15" y="63" width="1" height="1" fill="#11101c"/>
<rect x="16" y="63" width="1" height="1" fill="#111523"/>
<rect x="17" y="63" width="1" height="1" fill="#0f121f"/>
<rect x="18" y="63" width="1" height="1" fill="#03050e"/>
<rect x="19" y="63" width="1" height="1" fill="#605e60"/>
<rect x="20" y="63" width="1" height="1" fill="#5e5c5f"/>
<rect x="21" y="63" width="1" height="1" fill="#5e5a5e"/>
</svg>`
  }
};

// 2. Folder-backed Flashcard Data (T-06 + T-09)
const FOLDER_STORAGE_KEY = "flashcard-fight-decks-v1";
const PROGRESS_STORAGE_KEY = "flashcard-fight-progress-v1";
const THEME_STORAGE_KEY = "flashcard-fight-theme-v1";
const DEFAULT_FOLDER_ID = "folder-general";
const CARD_SKINS = ["arcade", "notebook", "cosmic", "silver", "gold"];
const SHOP_PRICES = { arcade: 0, notebook: 0, cosmic: 8, silver: 20, gold: 120 };
const SHOP_STORAGE_KEY = "flashcard-fight-shop-v1";
function bossMaxHpForLevel(level) {
  let maxHp = 30;
  for (let nextLevel = 2; nextLevel <= level; nextLevel += 1) {
    maxHp += nextLevel <= 5 ? 10 : nextLevel <= 10 ? 8 : nextLevel <= 15 ? 6 : 4;
  }
  return maxHp;
}
let shopState = (() => { try { const s = JSON.parse(localStorage.getItem(SHOP_STORAGE_KEY)); return { rubies: Number.isSafeInteger(s?.rubies) && s.rubies >= 0 ? s.rubies : 0, owned: Array.isArray(s?.owned) ? [...new Set(["arcade", "notebook", ...s.owned.filter((x) => ["cosmic", "silver", "gold"].includes(x))])] : ["arcade", "notebook"], ownedOutfits: Array.isArray(s?.ownedOutfits) ? [...new Set(["scholar", ...s.ownedOutfits.filter((x) => ["mage", "slayer", "cyber"].includes(x))])] : ["scholar"], currentOutfit: (typeof s?.currentOutfit === "string" && PLAYER_OUTFITS[s.currentOutfit]) ? s.currentOutfit : "scholar" }; } catch (_) { return { rubies: 0, owned: ["arcade", "notebook"], ownedOutfits: ["scholar"], currentOutfit: "scholar" }; } })();
function saveShop() { try { localStorage.setItem(SHOP_STORAGE_KEY, JSON.stringify(shopState)); } catch (_) {} }
function renderShop() {
  document.getElementById("ruby-balance").textContent = shopState.rubies;
  document.getElementById("ruby-balance-shop").textContent = shopState.rubies;
  document.querySelectorAll("[data-shop-skin]").forEach((b) => {
    const skin = b.dataset.shopSkin, owned = shopState.owned.includes(skin);
    b.textContent = owned ? (gameState.cardSkin === skin ? "Selected" : "Select") : "Buy";
    b.disabled = owned && gameState.cardSkin === skin;
    b.closest(".shop-skin-card")?.classList.toggle("locked", !owned);
  });
  cardSkinButtons.forEach((b) => {
    b.hidden = !shopState.owned.includes(b.dataset.cardSkinOption);
  });
  document.querySelectorAll("[data-shop-outfit]").forEach((b) => {
    const outfitId = b.dataset.shopOutfit;
    const owned = shopState.ownedOutfits.includes(outfitId);
    b.textContent = owned ? (shopState.currentOutfit === outfitId ? "Selected" : "Select") : "Buy";
    b.disabled = owned && shopState.currentOutfit === outfitId;
    b.closest(".shop-skin-card")?.classList.toggle("locked", !owned);
  });
  Object.keys(PLAYER_OUTFITS).forEach((id) => {
    const previewEl = document.getElementById(`preview-outfit-${id}`);
    if (previewEl) {
      previewEl.innerHTML = PLAYER_OUTFITS[id].svg;
    }
  });
}
function awardRubies() {
  const amount = Math.random() < 0.5 ? 2 : 3;
  const bossRect = bossStageEl.getBoundingClientRect();
  for (let i = 0; i < amount; i++) {
    const gem = document.createElement("span");
    gem.className = "ruby-drop ruby-drop-fall";
    gem.setAttribute("aria-hidden", "true");
    gem.innerHTML = '<svg viewBox="0 0 32 32"><path d="M8 3h16l6 9-14 18L2 12z" fill="#e11d48" stroke="#881337" stroke-width="2"/><path d="M8 3l3 9 5 18 5-18 3-9M2 12h28" fill="none" stroke="#fda4af" stroke-width="2"/></svg>';
    gem.style.left = `${bossRect.left + bossRect.width / 2}px`;
    gem.style.top = `${bossRect.top + bossRect.height / 2}px`;
    gem.style.animationDelay = `${i * 140}ms`;
    document.body.append(gem);
    gem.addEventListener("animationend", (event) => {
      if (event.animationName === "rubyDropFall") {
        const gemRect = gem.getBoundingClientRect();
        const counterRect = document.getElementById("ruby-counter").getBoundingClientRect();
        gem.className = "ruby-drop ruby-drop-fly";
        gem.style.left = `${gemRect.left}px`;
        gem.style.top = `${gemRect.top}px`;
        gem.style.setProperty("--ruby-x", `${counterRect.left + counterRect.width / 2 - gemRect.left}px`);
        gem.style.setProperty("--ruby-y", `${counterRect.top + counterRect.height / 2 - gemRect.top}px`);
      } else {
        shopState.rubies += 1;
        saveShop();
        renderShop();
        gem.remove();
      }
    });
  }
}
const THEMES = ["dark", "light"];
const CARD_ORDER_MODES = ["ordered", "shuffled-cycle"];
const IMPORT_NEW_FOLDER_VALUE = "__create_new_folder__";
const FLASHCARD_IMPORT_PROMPT = [
  "Convert the attached study material / notes below into a downloadable flashcard deck in valid JSON format.",
  "",
  "",
  "Strict formatting rules:",
  "",
  "1. Create a downloadable file named flashcards.json. The file must contain ONLY raw, valid JSON (no markdown commentary before or after).",
  "",
  "2. Structure the output as a single top-level JSON array of objects, using ONLY the exact lowercase keys \"question\" and \"answer\".",
  "",
  "3. Keep every \"answer\" short, specific, and easy to type (1 to 3 words maximum — no full sentences, no parentheses, and no slash-separated alternatives).",
  "",
  "4. Avoid special diacritics/accents in answers so they can be typed on a standard keyboard.",
  "",
  "5. Generate high-yield flashcards covering the core terms and concepts.",
  "",
  "Example format:",
  "",
  "[",
  "",
  "  { \"question\": \"Term or short prompt\", \"answer\": \"ExactAnswer\" }",
  "",
  "]",
  "",
  "",
  "Study material:",
  "",
  "[PASTE NOTES OR ATTACH PDF HERE]"
].join("\n");

function loadTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    return THEMES.includes(savedTheme) ? savedTheme : "dark";
  } catch (error) {
    return "dark";
  }
}

function createDefaultProgress() {
  return {
    level: 1,
    currentHp: 30,
    maxHp: 30,
    streak: 0,
    cardSkin: "arcade",
    recoveredDefeat: false
  };
}

function loadProgress() {
  const defaultProgress = createDefaultProgress();
  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY));
    if (!saved || saved.version !== 1 || !Number.isSafeInteger(saved.level) || saved.level < 1 ||
      !Number.isSafeInteger(saved.currentHp) || saved.currentHp < 0 ||
      !Number.isSafeInteger(saved.streak) || saved.streak < 0 ||
      !CARD_SKINS.includes(saved.cardSkin)) {
      return defaultProgress;
    }

    const savedMaxHp = bossMaxHpForLevel(saved.level);
    if (!Number.isSafeInteger(savedMaxHp) || !Number.isSafeInteger(saved.maxHp) || saved.maxHp < 30 || saved.currentHp > saved.maxHp) {
      return defaultProgress;
    }

    const recoveredDefeat = saved.currentHp === 0;
    const level = saved.level + (recoveredDefeat ? 1 : 0);
    const maxHp = bossMaxHpForLevel(level);
    if (!Number.isSafeInteger(level) || !Number.isSafeInteger(maxHp)) return defaultProgress;

    return {
      level,
      currentHp: recoveredDefeat ? maxHp : Math.min(saved.currentHp, maxHp),
      maxHp,
      streak: saved.streak,
      cardSkin: saved.cardSkin,
      recoveredDefeat
    };
  } catch (error) {
    return defaultProgress;
  }
}

function createDefaultFolderData() {
  return {
    folders: [{
      id: DEFAULT_FOLDER_ID,
      name: "General",
      cards: [
        { id: "card-1", question: "Capital of Korea", answer: "Seoul" },
        { id: "card-2", question: "Largest planet in solar system", answer: "Jupiter" },
        { id: "card-3", question: "Process by which plants make food", answer: "Photosynthesis" }
      ]
    }],
    activeFolderId: DEFAULT_FOLDER_ID
  };
}

function isValidFolderData(data) {
  return data && Array.isArray(data.folders) && data.folders.length > 0 &&
    data.folders.every((folder) => folder && typeof folder.id === "string" &&
      typeof folder.name === "string" && Array.isArray(folder.cards) &&
      folder.cards.every((card) => card && (typeof card.id === "string" || typeof card.id === "number") &&
        typeof card.question === "string" && typeof card.answer === "string"));
}

function loadFolderData() {
  try {
    const savedData = JSON.parse(localStorage.getItem(FOLDER_STORAGE_KEY));
    if (isValidFolderData(savedData)) {
      const activeExists = savedData.folders.some((folder) => folder.id === savedData.activeFolderId);
      return {
        folders: savedData.folders,
        activeFolderId: activeExists ? savedData.activeFolderId : savedData.folders[0].id
      };
    }
  } catch (error) {
    // Use the starter folder when storage is unavailable or contains invalid data.
  }
  return createDefaultFolderData();
}

const savedFolderData = loadFolderData();
let folders = savedFolderData.folders;
let activeFolderId = savedFolderData.activeFolderId;
let editingCardId = null;
let folderEditorMode = null;
let attackInProgress = false;
let answerRevealed = false;
let cardOrderMode = "shuffled-cycle";
let shuffledCycle = [];
let shuffledCycleDeckSignature = "";
const savedProgress = loadProgress();

function getActiveFolder() {
  return folders.find((folder) => folder.id === activeFolderId) || folders[0];
}

function getActiveDeck() {
  return getActiveFolder().cards;
}

function resetShuffledCycle() {
  shuffledCycle = [];
  shuffledCycleDeckSignature = "";
  resetMissedQueue(); // [Jaemin] T-16: folder, order mode, or deck changed
}

function shuffleCardIds(cardIds) {
  for (let index = cardIds.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [cardIds[index], cardIds[swapIndex]] = [cardIds[swapIndex], cardIds[index]];
  }
  return cardIds;
}

function getNextCardIndex(deck) {
  if (deck.length <= 1) return 0;
  if (cardOrderMode === "ordered") return (gameState.currentCardIndex + 1) % deck.length;

  const currentCardId = String(deck[gameState.currentCardIndex].id);
  const deckSignature = JSON.stringify(deck.map((card) => String(card.id)));
  if (deckSignature !== shuffledCycleDeckSignature || !shuffledCycle.includes(currentCardId)) {
    const remainingCardIds = deck
      .map((card) => String(card.id))
      .filter((cardId) => cardId !== currentCardId);
    shuffledCycle = [currentCardId, ...shuffleCardIds(remainingCardIds)];
    shuffledCycleDeckSignature = deckSignature;
  }

  let cyclePosition = shuffledCycle.indexOf(currentCardId);
  if (cyclePosition === shuffledCycle.length - 1) {
    shuffledCycle = shuffleCardIds(deck.map((card) => String(card.id)));
    if (shuffledCycle.length > 1 && shuffledCycle[0] === currentCardId) {
      [shuffledCycle[0], shuffledCycle[1]] = [shuffledCycle[1], shuffledCycle[0]];
    }
    cyclePosition = -1;
  }

  const nextCardId = shuffledCycle[cyclePosition + 1];
  const nextIndex = deck.findIndex((card) => String(card.id) === nextCardId);
  return nextIndex >= 0 ? nextIndex : 0;
}

function getPreviousCardIndex(deck) {
  if (deck.length <= 1) return 0;
  if (cardOrderMode === "ordered") return (gameState.currentCardIndex - 1 + deck.length) % deck.length;

  const currentCardId = String(deck[gameState.currentCardIndex].id);
  const deckSignature = JSON.stringify(deck.map((card) => String(card.id)));
  if (deckSignature !== shuffledCycleDeckSignature || !shuffledCycle.includes(currentCardId)) {
    const remainingCardIds = deck
      .map((card) => String(card.id))
      .filter((cardId) => cardId !== currentCardId);
    shuffledCycle = [currentCardId, ...shuffleCardIds(remainingCardIds)];
    shuffledCycleDeckSignature = deckSignature;
  }

  const cyclePosition = shuffledCycle.indexOf(currentCardId);
  const previousCardId = shuffledCycle[(cyclePosition - 1 + shuffledCycle.length) % shuffledCycle.length];
  const previousIndex = deck.findIndex((card) => String(card.id) === previousCardId);
  return previousIndex >= 0 ? previousIndex : 0;
}

function saveFolderData() {
  try {
    localStorage.setItem(FOLDER_STORAGE_KEY, JSON.stringify({ folders, activeFolderId }));
    return true;
  } catch (error) {
    return false;
  }
}

function createUniqueId(prefix, usedIds) {
  let id;
  do {
    id = `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  } while (usedIds.has(id));
  return id;
}

// [Jaemin 2026-11-14] T-14: typo-tolerant grading -------------------------------
// A card's `answer` string may list alternatives separated by "|" (e.g. "color|colour").
const ANSWER_SEPARATOR = "|";
// Answers shorter than this (after normalizing) must match exactly, so short
// answers like "Gene"/"Gone" or "Peru"/"Perm" are never mixed up.
const TYPO_MIN_LENGTH = 5;

function getAcceptedAnswers(card) {
  const parts = String(card.answer).split(ANSWER_SEPARATOR).map((part) => part.trim()).filter(Boolean);
  return parts.length > 0 ? parts : [String(card.answer).trim()];
}

function normalizeAnswer(text) {
  const base = String(text).normalize("NFKC").toLowerCase().trim();
  const cleaned = base
    .replace(/['’‘`]/g, "")                 // apostrophes: N'Djamena = NDjamena
    .replace(/(?<!\d)[.,]|[.,](?!\d)/g, " ") // periods/commas, but keep 3.14 and 1,000
    .replace(/[-–—](?!\d)/g, " ")           // hyphens, but keep the minus in -5
    .replace(/^\s*(the|an|a)\s+/, "")       // one leading article
    .replace(/\s+/g, "");                   // all spacing
  return cleaned || base;
}

function isWithinOneEdit(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i += 1;
  if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1);   // substitution
  return a.length > b.length
    ? a.slice(i + 1) === b.slice(i)                                      // extra character typed
    : a.slice(i) === b.slice(i + 1);                                     // character missing
}

// Returns { correct, typo, matchedAnswer }. `typo` is true when the answer was
// accepted only because of the one-character tolerance.
function gradeAnswer(userText, card) {
  const accepted = getAcceptedAnswers(card);
  const typed = normalizeAnswer(userText);
  for (const answer of accepted) {
    if (typed === normalizeAnswer(answer)) return { correct: true, typo: false, matchedAnswer: answer };
  }
  const typedDigits = typed.replace(/\D/g, "");
  for (const answer of accepted) {
    const target = normalizeAnswer(answer);
    // Numbers must always match exactly: 1945 is not a typo of 1946.
    if (target.length >= TYPO_MIN_LENGTH && typedDigits === target.replace(/\D/g, "") &&
      isWithinOneEdit(typed, target)) {
      return { correct: true, typo: true, matchedAnswer: answer };
    }
  }
  return { correct: false, typo: false, matchedAnswer: null };
}

// [Jaemin 2026-11-14] Reveal loophole fix (optional - set to false for the old behaviour).
// When true, a card whose answer was revealed cannot be attacked until another
// card has been answered correctly; the player has to skip it with Next/Previous.
const LOCK_REVEALED_CARDS = true;
let lockedRevealedCardId = null;
// [Jaemin 2026-11-14] True while the 700 ms boss-defeat transition runs (double level-up fix).
let defeatInProgress = false;

// [Jaemin] T-15: the same lock is also set after a miss (always on; the flag above
// only controls whether Reveal sets it).
function isCardLocked(card) {
  return Boolean(card) && lockedRevealedCardId !== null &&
    String(card.id) === lockedRevealedCardId;
}
// -------------------------------------------------------------------------------

// [Jaemin 2026-11-14] T-16: requeue missed cards ---------------------------------
// A missed card comes back as the 5th to 10th card after the miss, or before the
// deck cycle restarts, whichever comes first. Session-only (not saved).
const REQUEUE_MIN_GAP = 5;
const REQUEUE_MAX_GAP = 10;
let missedQueue = [];          // [{ id, dueIn }] in the order the cards were missed
let cycleAnchorCardId = null;  // last card served by the normal order while a requeued card is shown
let reviewCardId = null;       // card currently shown because it was requeued

function resetMissedQueue() {
  missedQueue = [];
  cycleAnchorCardId = null;
  reviewCardId = null;
}

function queueMissedCard(card) {
  const id = String(card.id);
  const gap = REQUEUE_MIN_GAP + Math.floor(Math.random() * (REQUEUE_MAX_GAP - REQUEUE_MIN_GAP + 1));
  missedQueue = missedQueue.filter((entry) => entry.id !== id);
  missedQueue.push({ id, dueIn: gap });
}

function unqueueMissedCard(card) {
  const id = String(card.id);
  missedQueue = missedQueue.filter((entry) => entry.id !== id);
}

function isAtCycleEnd(deck, index) {
  if (cardOrderMode === "ordered") return index === deck.length - 1;
  const cardId = String(deck[index].id);
  return shuffledCycle.length === deck.length && shuffledCycle[shuffledCycle.length - 1] === cardId;
}

// Use this instead of getNextCardIndex whenever play moves forward.
function getNextCardIndexWithRequeue(deck) {
  if (deck.length <= 1) {
    resetMissedQueue();
    return 0;
  }
  const displayedIndex = gameState.currentCardIndex;
  const displayedId = String(deck[displayedIndex].id);
  const indexOfId = (id) => deck.findIndex((card) => String(card.id) === id);

  // Drop cards that were deleted, then count this move for every waiting card.
  missedQueue = missedQueue.filter((entry) => indexOfId(entry.id) >= 0);
  missedQueue.forEach((entry) => { entry.dueIn -= 1; });

  // The normal order continues from the anchor, not from a requeued card.
  const anchorIndex = cycleAnchorCardId !== null ? indexOfId(cycleAnchorCardId) : -1;
  const baseIndex = anchorIndex >= 0 ? anchorIndex : displayedIndex;

  const waiting = missedQueue.filter((entry) => entry.id !== displayedId);
  const due = waiting.find((entry) => entry.dueIn <= 0) ||
    (isAtCycleEnd(deck, baseIndex) ? waiting[0] : undefined);
  if (due) {
    missedQueue = missedQueue.filter((entry) => entry !== due);
    if (anchorIndex < 0) cycleAnchorCardId = displayedId;
    if (lockedRevealedCardId === due.id) lockedRevealedCardId = null; // it is being asked again
    reviewCardId = due.id;
    return indexOfId(due.id);
  }

  cycleAnchorCardId = null;
  reviewCardId = null;
  gameState.currentCardIndex = baseIndex;
  let nextIndex = getNextCardIndex(deck);
  if (nextIndex === displayedIndex && deck.length > 2) {
    // Do not show the same card twice in a row right after a requeued card.
    gameState.currentCardIndex = nextIndex;
    nextIndex = getNextCardIndex(deck);
  }
  gameState.currentCardIndex = displayedIndex;
  return nextIndex;
}
// -------------------------------------------------------------------------------

// 3. Game State
const gameState = {
  level: savedProgress.level,
  currentHp: savedProgress.currentHp,
  maxHp: savedProgress.maxHp,
  currentBossIndex: (savedProgress.level - 1) % BOSSES.length,
  currentCardIndex: cardOrderMode === "shuffled-cycle" && getActiveDeck().length > 0
    ? Math.floor(Math.random() * getActiveDeck().length)
    : 0,
  streak: savedProgress.streak,
  cardSkin: savedProgress.cardSkin
};

function saveProgress() {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify({
      version: 1,
      level: gameState.level,
      currentHp: gameState.currentHp,
      maxHp: gameState.maxHp,
      streak: gameState.streak,
      cardSkin: gameState.cardSkin
    }));
    return true;
  } catch (error) {
    return false;
  }
}

// 4. DOM Elements
const levelBadgeEl = document.getElementById("level-badge");
const streakBadgeEl = document.getElementById("streak-badge");
const themeToggleButtonEl = document.getElementById("btn-theme-toggle");
const bossTitleEl = document.getElementById("boss-title");
const bossLevelTagEl = document.getElementById("boss-level-tag");
const bossHpFillEl = document.getElementById("boss-hp-fill");
const bossHpTextEl = document.getElementById("boss-hp-text");
const bossStageEl = document.getElementById("boss-stage");
const cardCounterEl = document.getElementById("card-counter");
const cardOrderModeSelectEl = document.getElementById("card-order-mode");
const cardQuestionBoxEl = document.getElementById("card-question-box");
const cardQuestionEl = document.getElementById("card-question");
const revealAnswerButtonEl = document.getElementById("btn-reveal-answer");
const previousCardButtonEl = document.getElementById("btn-previous-card");
const nextCardButtonEl = document.getElementById("btn-next-card");
const answerFormEl = document.getElementById("answer-form");
const answerInputEl = document.getElementById("answer-input");
const battleFeedbackEl = document.getElementById("battle-feedback");
const flashcardBoxEl = document.getElementById("flashcard-box");
const cardSkinButtons = document.querySelectorAll(".card-skin-option");
const attackButtonEl = document.getElementById("btn-submit-answer");
const folderSelectEl = document.getElementById("active-folder-select");
const newFolderButtonEl = document.getElementById("btn-new-folder");
const renameFolderButtonEl = document.getElementById("btn-rename-folder");
const folderEditorFormEl = document.getElementById("folder-editor-form");
const folderNameInputEl = document.getElementById("folder-name-input");
const folderNameLabelEl = document.getElementById("folder-name-label");
const saveFolderButtonEl = document.getElementById("btn-save-folder");
const cancelFolderButtonEl = document.getElementById("btn-cancel-folder");
const cardEditorFormEl = document.getElementById("card-editor-form");
const cardEditorTitleEl = document.getElementById("card-editor-title");
const managerQuestionInputEl = document.getElementById("manager-question-input");
const managerAnswerInputEl = document.getElementById("manager-answer-input");
const saveCardButtonEl = document.getElementById("btn-save-card");
const cancelCardEditButtonEl = document.getElementById("btn-cancel-card-edit");
const managedCardListEl = document.getElementById("managed-card-list");
const folderCardCountEl = document.getElementById("folder-card-count");
const managerFeedbackEl = document.getElementById("manager-feedback");
const importDialogEl = document.getElementById("import-dialog");
const openImportButtonEl = document.getElementById("btn-open-import");
const closeImportButtonEl = document.getElementById("btn-close-import");
const cancelImportButtonEl = document.getElementById("btn-cancel-import");
const importFormEl = document.getElementById("import-form");
const importFileInputEl = document.getElementById("import-json-file");
const importFolderSelectEl = document.getElementById("import-folder-select");
const importNewFolderFieldsEl = document.getElementById("import-new-folder-fields");
const importNewFolderNameInputEl = document.getElementById("import-new-folder-name");
const copyImportPromptButtonEl = document.getElementById("btn-copy-import-prompt");
const importFeedbackEl = document.getElementById("import-feedback");

function setTheme(theme, persist = true) {
  const activeTheme = THEMES.includes(theme) ? theme : "dark";
  document.documentElement.dataset.theme = activeTheme;
  const isDark = activeTheme === "dark";
  themeToggleButtonEl.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  themeToggleButtonEl.setAttribute("aria-label", isDark ? "Switch to light study theme" : "Switch to dark arcade theme");
  themeToggleButtonEl.setAttribute("aria-pressed", String(!isDark));
  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, activeTheme);
    } catch (error) {
      // The theme still changes for this session if browser storage is unavailable.
    }
  }
}

// 5. Streak & Animation Helper Functions (T-03 + T-04)
function updateStreakUI() {
  streakBadgeEl.classList.remove("streak-active", "streak-fire");
  if (gameState.streak >= 3) {
    const bonusDmg = Math.min((gameState.streak - 2) * 2, 20);
    streakBadgeEl.classList.add("streak-fire");
    streakBadgeEl.textContent = `🔥 ${gameState.streak}x COMBO! (+${bonusDmg} Dmg)`;
  } else if (gameState.streak > 0) {
    streakBadgeEl.classList.add("streak-active");
    streakBadgeEl.textContent = `🔥 ${gameState.streak} Streak`;
  } else {
    streakBadgeEl.textContent = `🔥 0 Streak`;
  }
}

function showFloatingDamage(amount, isCrit) {
  const dmgEl = document.createElement("div");
  dmgEl.className = "floating-dmg";
  if (isCrit) {
    dmgEl.style.color = "#f59e0b";
    dmgEl.textContent = `-${amount} CRIT!`;
  } else {
    dmgEl.textContent = `-${amount}`;
  }
  bossStageEl.appendChild(dmgEl);
  setTimeout(() => dmgEl.remove(), 800);
}

function triggerFlyingCardAnimation(damageDealt, isCrit, onImpactCallback) {
  const playerStageEl = document.getElementById("player-stage");
  const originEl = playerStageEl || flashcardBoxEl;
  const originRect = originEl.getBoundingClientRect();
  const bossRect = bossStageEl.getBoundingClientRect();

  const projectile = document.createElement("div");
  projectile.className = "flying-projectile";
  projectile.dataset.cardSkin = flashcardBoxEl.dataset.cardSkin || "arcade";
  projectile.setAttribute("aria-hidden", "true");
  projectile.textContent = isCrit ? "🔥" : "🃏";
  
  // Launch from player's hand/stage area
  projectile.style.left = `${originRect.left + originRect.width / 2 - 45}px`;
  projectile.style.top = `${originRect.top + 10}px`;

  const deltaX = (bossRect.left + bossRect.width / 2) - (originRect.left + originRect.width / 2);
  const deltaY = (bossRect.top + bossRect.height / 2) - (originRect.top + 10);
  projectile.style.setProperty("--target-x", `${deltaX}px`);
  projectile.style.setProperty("--target-y", `${deltaY}px`);

  document.body.appendChild(projectile);
  const playerCharEl = document.getElementById("player-character");
  if (playerCharEl) {
    playerCharEl.classList.remove("player-throw");
    void playerCharEl.offsetWidth;
    playerCharEl.classList.add("player-throw");
    setTimeout(() => playerCharEl.classList.remove("player-throw"), 400);
  }

  setTimeout(() => {
    projectile.remove();
    // Boss hit vibration & flash
    bossStageEl.classList.remove("boss-hit");
    void bossStageEl.offsetWidth; // force reflow
    bossStageEl.classList.add("boss-hit");
    showFloatingDamage(damageDealt, isCrit);
    setTimeout(() => bossStageEl.classList.remove("boss-hit"), 450);

    if (onImpactCallback) onImpactCallback();
  }, 400);
}

// 6. Render Functions
function updateHealthBar() {
  const percentage = Math.max(0, Math.min(100, (gameState.currentHp / gameState.maxHp) * 100));
  bossHpFillEl.style.width = `${percentage}%`;
  bossHpTextEl.textContent = `${gameState.currentHp} / ${gameState.maxHp} HP`;

  // Color dynamics
  if (percentage > 50) {
    bossHpFillEl.style.backgroundColor = "var(--hp-green)";
  } else if (percentage > 25) {
    bossHpFillEl.style.backgroundColor = "var(--hp-yellow)";
  } else {
    bossHpFillEl.style.backgroundColor = "var(--hp-red)";
  }
}


function renderPlayer() {
  const container = document.getElementById("player-character");
  if (!container) return;
  const outfit = PLAYER_OUTFITS[shopState.currentOutfit] || PLAYER_OUTFITS.scholar;
  container.innerHTML = outfit.svg;
}

function renderBoss() {
  const boss = BOSSES[gameState.currentBossIndex];
  bossTitleEl.textContent = boss.name;
  bossLevelTagEl.textContent = `Lvl ${gameState.level}`;
  levelBadgeEl.textContent = `Level ${gameState.level}`;
  bossStageEl.innerHTML = boss.svg;
  updateHealthBar();
}

function renderCard(focusInput = true) {
  const deck = getActiveDeck();
  answerRevealed = false;
  cardQuestionBoxEl.classList.remove("answer-revealed");
  revealAnswerButtonEl.textContent = "Reveal answer";
  revealAnswerButtonEl.setAttribute("aria-pressed", "false");
  if (deck.length === 0) {
    gameState.currentCardIndex = 0;
    cardCounterEl.textContent = "No cards in this folder";
    cardQuestionEl.textContent = "Add a flashcard below to battle in this folder.";
    answerInputEl.value = "";
    answerInputEl.disabled = true;
    attackButtonEl.disabled = true;
    revealAnswerButtonEl.disabled = true;
    previousCardButtonEl.disabled = true;
    nextCardButtonEl.disabled = true;
    return;
  }

  gameState.currentCardIndex = Math.max(0, Math.min(gameState.currentCardIndex, deck.length - 1));
  const card = deck[gameState.currentCardIndex];
  // [Jaemin] T-16: mark a card that is back because it was missed
  if (reviewCardId !== null && String(card.id) !== reviewCardId) reviewCardId = null;
  cardCounterEl.textContent = `Card ${gameState.currentCardIndex + 1} / ${deck.length}` +
    (reviewCardId !== null ? " · Missed earlier" : "");
  cardQuestionEl.textContent = card.question;
  answerInputEl.value = "";
  const cardLocked = isCardLocked(card); // [Jaemin] revealed cards stay locked
  answerInputEl.disabled = cardLocked;
  attackButtonEl.disabled = cardLocked;
  revealAnswerButtonEl.disabled = false;
  previousCardButtonEl.disabled = deck.length <= 1 || attackInProgress;
  nextCardButtonEl.disabled = deck.length <= 1 || attackInProgress;
  if (focusInput && !cardLocked) answerInputEl.focus();
  document.dispatchEvent(new CustomEvent("ff:card-shown", { detail: { cardId: String(card.id) } })); // [Merge 261126] adventure.js hook
}

function handleRevealAnswer() {
  const deck = getActiveDeck();
  if (deck.length === 0) return;

  answerRevealed = !answerRevealed;
  const card = deck[gameState.currentCardIndex];
  // [Jaemin] show alternatives as "a / b" instead of the raw "a|b"
  cardQuestionEl.textContent = answerRevealed ? getAcceptedAnswers(card).join(" / ") : card.question;
  cardQuestionBoxEl.classList.toggle("answer-revealed", answerRevealed);
  revealAnswerButtonEl.textContent = answerRevealed ? "Show question" : "Reveal answer";
  revealAnswerButtonEl.setAttribute("aria-pressed", String(answerRevealed));
  // [Jaemin] lock the card once revealed (not for a one-card deck, which cannot be skipped)
  if (answerRevealed && LOCK_REVEALED_CARDS && deck.length > 1) lockedRevealedCardId = String(card.id);
  const cardLocked = isCardLocked(card);
  answerInputEl.disabled = answerRevealed || cardLocked;
  attackButtonEl.disabled = answerRevealed || cardLocked;

  if (answerRevealed) {
    gameState.streak = 0;
    updateStreakUI();
    saveProgress();
    battleFeedbackEl.className = "battle-feedback";
    battleFeedbackEl.textContent = "Answer revealed. Combo reset; no damage dealt.";
  } else {
    battleFeedbackEl.className = "battle-feedback";
    battleFeedbackEl.textContent = cardLocked ? "This card is locked until you answer another card. Use Next to keep fighting." : "";
    if (!cardLocked) answerInputEl.focus();
  }
}

function handleManualCardNavigation(direction) {
  if (attackInProgress) return;
  const deck = getActiveDeck();
  if (deck.length <= 1) return;

  // [Jaemin] T-16: Next goes through the missed-card queue; Previous leaves it alone
  if (direction === "previous") {
    cycleAnchorCardId = null;
    reviewCardId = null;
    gameState.currentCardIndex = getPreviousCardIndex(deck);
  } else {
    gameState.currentCardIndex = getNextCardIndexWithRequeue(deck);
  }
  gameState.streak = 0;
  updateStreakUI();
  saveProgress();
  battleFeedbackEl.className = "battle-feedback";
  battleFeedbackEl.textContent = direction === "next"
    ? "Skipped to next card. Combo reset; no damage dealt."
    : "Moved to previous card. Combo reset; no damage dealt.";
  renderCard();
}

function setManagerFeedback(message, isError = false) {
  managerFeedbackEl.textContent = message;
  managerFeedbackEl.classList.toggle("feedback-miss", isError);
  managerFeedbackEl.classList.toggle("feedback-hit", Boolean(message) && !isError);
}

function setDeckManagerDisabled(disabled) {
  [
    cardOrderModeSelectEl,
    folderSelectEl,
    newFolderButtonEl,
    renameFolderButtonEl,
    folderNameInputEl,
    saveFolderButtonEl,
    cancelFolderButtonEl,
    managerQuestionInputEl,
    managerAnswerInputEl,
    saveCardButtonEl,
    cancelCardEditButtonEl,
    previousCardButtonEl,
    nextCardButtonEl
  ].forEach((control) => {
    control.disabled = disabled;
  });
  managedCardListEl.querySelectorAll("button").forEach((button) => {
    button.disabled = disabled;
  });
}

function renderFolderSelector() {
  folderSelectEl.replaceChildren();
  folders.forEach((folder) => {
    const option = document.createElement("option");
    option.value = folder.id;
    option.textContent = folder.name;
    option.selected = folder.id === activeFolderId;
    folderSelectEl.appendChild(option);
  });
}

function renderManagedCards() {
  const deck = getActiveDeck();
  managedCardListEl.replaceChildren();
  folderCardCountEl.textContent = `${deck.length} ${deck.length === 1 ? "card" : "cards"}`;

  if (deck.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty-card-list";
    emptyItem.textContent = "This folder is empty. Add a card above.";
    managedCardListEl.appendChild(emptyItem);
    return;
  }

  deck.forEach((card) => {
    const item = document.createElement("li");
    item.className = "managed-card-item";

    const details = document.createElement("div");
    details.className = "managed-card-details";
    const question = document.createElement("p");
    question.className = "managed-card-question";
    question.textContent = card.question;
    const answer = document.createElement("p");
    answer.className = "managed-card-answer";
    answer.textContent = `Answer: ${card.answer}`;
    details.append(question, answer);

    const actions = document.createElement("div");
    actions.className = "managed-card-actions";
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "btn";
    editButton.dataset.cardAction = "edit";
    editButton.dataset.cardId = String(card.id);
    editButton.setAttribute("aria-label", `Edit card: ${card.question}`);
    editButton.textContent = "Edit";
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "btn manager-delete-button";
    deleteButton.dataset.cardAction = "delete";
    deleteButton.dataset.cardId = String(card.id);
    deleteButton.setAttribute("aria-label", `Delete card: ${card.question}`);
    deleteButton.textContent = "Delete";
    actions.append(editButton, deleteButton);

    item.append(details, actions);
    managedCardListEl.appendChild(item);
  });
}

function renderDeckManager() {
  renderFolderSelector();
  renderManagedCards();
}

function resetCardEditor() {
  editingCardId = null;
  cardEditorFormEl.reset();
  cardEditorTitleEl.textContent = "Add a card";
  saveCardButtonEl.textContent = "Add card";
  cancelCardEditButtonEl.hidden = true;
}

function beginCardEdit(cardId) {
  const card = getActiveDeck().find((item) => String(item.id) === String(cardId));
  if (!card) return;

  editingCardId = card.id;
  managerQuestionInputEl.value = card.question;
  managerAnswerInputEl.value = card.answer;
  cardEditorTitleEl.textContent = "Edit card";
  saveCardButtonEl.textContent = "Save changes";
  cancelCardEditButtonEl.hidden = false;
  managerQuestionInputEl.focus();
}

function deleteCard(cardId) {
  const deck = getActiveDeck();
  const deletedIndex = deck.findIndex((card) => String(card.id) === String(cardId));
  if (deletedIndex < 0) return;

  const deletedCard = deck[deletedIndex];
  deck.splice(deletedIndex, 1);
  if (editingCardId !== null && String(editingCardId) === String(cardId)) resetCardEditor();
  if (deletedIndex < gameState.currentCardIndex) gameState.currentCardIndex -= 1;
  gameState.currentCardIndex = deck.length === 0
    ? 0
    : Math.min(gameState.currentCardIndex, deck.length - 1);

  const saved = saveFolderData();
  renderManagedCards();
  renderCard(false);
  setManagerFeedback(saved
    ? `Deleted “${deletedCard.question}”.`
    : "Card deleted for this session, but browser storage is unavailable.", !saved);
}

function openFolderEditor(mode) {
  folderEditorMode = mode;
  const activeFolder = getActiveFolder();
  const isRename = mode === "rename";
  folderNameLabelEl.textContent = isRename ? "New folder name" : "Folder name";
  folderNameInputEl.value = isRename ? activeFolder.name : "";
  saveFolderButtonEl.textContent = isRename ? "Save name" : "Create folder";
  folderEditorFormEl.hidden = false;
  folderNameInputEl.focus();
}

function closeFolderEditor() {
  folderEditorMode = null;
  folderEditorFormEl.reset();
  folderEditorFormEl.hidden = true;
}

function selectFolder(folderId) {
  if (!folders.some((folder) => folder.id === folderId)) return;
  resetCardEditor();
  activeFolderId = folderId;
  resetShuffledCycle();
  gameState.currentCardIndex = 0;
  gameState.streak = 0;
  updateStreakUI();
  saveProgress();
  const saved = saveFolderData();
  renderDeckManager();
  renderCard(false);
  setManagerFeedback(saved
    ? `Selected “${getActiveFolder().name}”.`
    : "Folder selected for this session, but browser storage is unavailable.", !saved);
}

function handleFolderEditorSubmit(event) {
  event.preventDefault();
  const name = folderNameInputEl.value.trim();
  if (!name) {
    setManagerFeedback("Enter a folder name.", true);
    folderNameInputEl.focus();
    return;
  }
  const wasRenaming = folderEditorMode === "rename";
  const activeFolder = getActiveFolder();
  const duplicateName = folders.some((folder) =>
    folder.id !== activeFolder.id && folder.name.toLowerCase() === name.toLowerCase()
  );
  if (folderEditorMode === "create" && folders.some((folder) => folder.name.toLowerCase() === name.toLowerCase())) {
    setManagerFeedback("A folder with that name already exists.", true);
    folderNameInputEl.focus();
    return;
  }
  if (folderEditorMode === "rename" && duplicateName) {
    setManagerFeedback("A folder with that name already exists.", true);
    folderNameInputEl.focus();
    return;
  }

  if (folderEditorMode === "create") {
    const folderIds = new Set(folders.map((folder) => folder.id));
    const folder = { id: createUniqueId("folder", folderIds), name, cards: [] };
    folders.push(folder);
    activeFolderId = folder.id;
    resetShuffledCycle();
    gameState.currentCardIndex = 0;
    gameState.streak = 0;
    updateStreakUI();
    saveProgress();
  } else if (folderEditorMode === "rename") {
    activeFolder.name = name;
  } else {
    return;
  }

  closeFolderEditor();
  const saved = saveFolderData();
  renderDeckManager();
  renderCard(false);
  setManagerFeedback(saved
    ? (wasRenaming ? `Folder renamed to “${name}”.` : `Created “${name}”.`)
    : "Folder updated for this session, but browser storage is unavailable.", !saved);
}

function handleCardEditorSubmit(event) {
  event.preventDefault();
  const question = managerQuestionInputEl.value.trim();
  const answer = managerAnswerInputEl.value.trim();
  if (!question || !answer) {
    setManagerFeedback("Enter both a question and an answer.", true);
    (!question ? managerQuestionInputEl : managerAnswerInputEl).focus();
    return;
  }

  const deck = getActiveDeck();
  if (editingCardId !== null) {
    const card = deck.find((item) => String(item.id) === String(editingCardId));
    if (!card) {
      resetCardEditor();
      return;
    }
    card.question = question;
    card.answer = answer;
  } else {
    const cardIds = new Set(folders.flatMap((folder) => folder.cards.map((card) => String(card.id))));
    deck.push({ id: createUniqueId("card", cardIds), question, answer });
  }

  const wasEditing = editingCardId !== null;
  resetCardEditor();
  const saved = saveFolderData();
  renderManagedCards();
  renderCard(false);
  setManagerFeedback(saved
    ? (wasEditing ? "Card updated." : "Card added.")
    : "Card updated for this session, but browser storage is unavailable.", !saved);
}

function handleManagedCardAction(event) {
  const button = event.target.closest("button[data-card-action]");
  if (!button) return;
  if (button.dataset.cardAction === "edit") beginCardEdit(button.dataset.cardId);
  if (button.dataset.cardAction === "delete") deleteCard(button.dataset.cardId);
}

function setImportFeedback(message, isError = false) {
  importFeedbackEl.textContent = message;
  importFeedbackEl.classList.toggle("feedback-miss", isError);
  importFeedbackEl.classList.toggle("feedback-hit", Boolean(message) && !isError);
}

function renderImportFolderOptions() {
  importFolderSelectEl.replaceChildren();
  folders.forEach((folder) => {
    const option = document.createElement("option");
    option.value = folder.id;
    option.textContent = folder.name;
    option.selected = folder.id === activeFolderId;
    importFolderSelectEl.appendChild(option);
  });

  const newFolderOption = document.createElement("option");
  newFolderOption.value = IMPORT_NEW_FOLDER_VALUE;
  newFolderOption.textContent = "Create a new folder";
  importFolderSelectEl.appendChild(newFolderOption);
}

function updateImportNewFolderFields() {
  const createFolder = importFolderSelectEl.value === IMPORT_NEW_FOLDER_VALUE;
  importNewFolderFieldsEl.hidden = !createFolder;
  importNewFolderNameInputEl.required = createFolder;
  if (createFolder) importNewFolderNameInputEl.focus();
}

function openImportDialog() {
  importFormEl.reset();
  renderImportFolderOptions();
  updateImportNewFolderFields();
  setImportFeedback("");
  importDialogEl.showModal();
  importFileInputEl.focus();
}

function getImportCardKey(question, answer) {
  return JSON.stringify([question.trim().toLowerCase(), answer.trim().toLowerCase()]);
}

function describeImportCounts(importedCount, invalidCount, duplicateCount) {
  const invalidLabel = invalidCount === 1 ? "invalid entry" : "invalid entries";
  const duplicateLabel = duplicateCount === 1 ? "duplicate" : "duplicates";
  return `Imported ${importedCount} ${importedCount === 1 ? "card" : "cards"}. Skipped ${invalidCount} ${invalidLabel} and ${duplicateCount} ${duplicateLabel}.`;
}

async function handleImportSubmit(event) {
  event.preventDefault();
  const file = importFileInputEl.files && importFileInputEl.files[0];
  if (!file) {
    setImportFeedback("Choose a JSON file to import.", true);
    return;
  }

  const createFolder = importFolderSelectEl.value === IMPORT_NEW_FOLDER_VALUE;
  const folderName = importNewFolderNameInputEl.value.trim();
  if (createFolder && !folderName) {
    setImportFeedback("Enter a name for the new folder.", true);
    importNewFolderNameInputEl.focus();
    return;
  }
  if (createFolder && folders.some((folder) => folder.name.trim().toLowerCase() === folderName.toLowerCase())) {
    setImportFeedback("A folder with that name already exists.", true);
    importNewFolderNameInputEl.focus();
    return;
  }

  let parsedData;
  try {
    parsedData = JSON.parse(await file.text());
  } catch (error) {
    setImportFeedback("The selected file does not contain valid JSON.", true);
    return;
  }
  if (!Array.isArray(parsedData)) {
    setImportFeedback("The JSON file must contain a top-level array of flashcards.", true);
    return;
  }

  const targetFolder = createFolder
    ? null
    : folders.find((folder) => folder.id === importFolderSelectEl.value);
  if (!createFolder && !targetFolder) {
    setImportFeedback("Choose an existing folder or create a new one.", true);
    return;
  }

  const existingCards = targetFolder ? targetFolder.cards : [];
  const seenCardKeys = new Set(existingCards.map((card) => getImportCardKey(card.question, card.answer)));
  const cardsToImport = [];
  let invalidCount = 0;
  let duplicateCount = 0;

  parsedData.forEach((entry) => {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      invalidCount += 1;
      return;
    }
    const keys = Object.keys(entry);
    if (keys.length !== 2 || !keys.includes("question") || !keys.includes("answer") ||
      typeof entry.question !== "string" || typeof entry.answer !== "string") {
      invalidCount += 1;
      return;
    }

    const question = entry.question.trim();
    const answer = entry.answer.trim();
    if (!question || !answer) {
      invalidCount += 1;
      return;
    }

    const cardKey = getImportCardKey(question, answer);
    if (seenCardKeys.has(cardKey)) {
      duplicateCount += 1;
      return;
    }
    seenCardKeys.add(cardKey);
    cardsToImport.push({ question, answer });
  });

  if (cardsToImport.length === 0) {
    const summary = describeImportCounts(0, invalidCount, duplicateCount);
    setImportFeedback(`${summary}${createFolder ? " No folder was created." : ""}`);
    return;
  }

  let destinationFolder = targetFolder;
  if (createFolder) {
    const folderIds = new Set(folders.map((folder) => folder.id));
    destinationFolder = { id: createUniqueId("folder", folderIds), name: folderName, cards: [] };
    folders.push(destinationFolder);
  }

  const cardIds = new Set(folders.flatMap((folder) => folder.cards.map((card) => String(card.id))));
  cardsToImport.forEach((card) => {
    destinationFolder.cards.push({
      id: createUniqueId("card", cardIds),
      question: card.question,
      answer: card.answer
    });
  });

  const saved = saveFolderData();
  if (destinationFolder.id === activeFolderId) {
    resetShuffledCycle();
    renderCard(false);
  }
  renderDeckManager();

  const summary = describeImportCounts(cardsToImport.length, invalidCount, duplicateCount);
  setImportFeedback(saved
    ? summary
    : `${summary} Imported for this session only; browser storage is unavailable.`, !saved);
}

function copyTextFallback(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  try {
    textarea.select();
    return document.execCommand("copy");
  } finally {
    textarea.remove();
  }
}

async function handleCopyImportPrompt() {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(FLASHCARD_IMPORT_PROMPT);
    } else if (!copyTextFallback(FLASHCARD_IMPORT_PROMPT)) {
      throw new Error("Clipboard access is unavailable.");
    }
    setImportFeedback("Generation prompt copied to the clipboard.");
  } catch (error) {
    try {
      if (copyTextFallback(FLASHCARD_IMPORT_PROMPT)) {
        setImportFeedback("Generation prompt copied to the clipboard.");
      } else {
        setImportFeedback("Could not copy the prompt. Check clipboard permissions and try again.", true);
      }
    } catch (fallbackError) {
      setImportFeedback("Could not copy the prompt. Check clipboard permissions and try again.", true);
    }
  }
}

function selectCardSkin(skin, persist = true) {
  if (!CARD_SKINS.includes(skin) || !shopState.owned.includes(skin)) return;
  const matchingButton = Array.from(cardSkinButtons).find(
    (button) => button.dataset.cardSkinOption === skin
  );

  gameState.cardSkin = skin;
  flashcardBoxEl.dataset.cardSkin = skin;
  cardSkinButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button === matchingButton));
  });
  if (persist) saveProgress();
}

// 7. Battle Mechanics & Event Handling (T-02 + T-03 + T-04)
function handleAnswerSubmit(e) {
  e.preventDefault();
  if (attackInProgress || defeatInProgress || answerRevealed) return; // [Jaemin] + defeatInProgress
  const userText = answerInputEl.value.trim();
  if (!userText) return;

  const deck = getActiveDeck();
  if (deck.length === 0) return;
  const currentCard = deck[gameState.currentCardIndex];
  if (isCardLocked(currentCard)) return; // [Jaemin] revealed card: must be skipped
  // [Jaemin] T-14: typo-tolerant grading (was: case-insensitive exact match)
  const grade = gradeAnswer(userText, currentCard);
  const isCorrect = grade.correct;
  const typoNote = grade.typo ? ` (Typo accepted - correct spelling: ${grade.matchedAnswer})` : "";
  // [Merge 261126] adventure.js hook: report every graded answer (no effect on battle logic)
  document.dispatchEvent(new CustomEvent("ff:answer", {
    detail: { correct: isCorrect, typo: grade.typo, cardId: String(currentCard.id), folderId: activeFolderId }
  }));

  if (isCorrect) {
    lockedRevealedCardId = null; // [Jaemin] another card was answered, so the revealed card unlocks
    unqueueMissedCard(currentCard); // [Jaemin] T-16: answered correctly, no need to ask again
    attackInProgress = true;
    attackButtonEl.disabled = true;
    revealAnswerButtonEl.disabled = true;
    setDeckManagerDisabled(true);
    gameState.streak += 1;
    updateStreakUI();

    // Combo starts on the third consecutive hit, then adds +2 HP per hit up to +20.
    const bonusDamage = Math.min(Math.max(gameState.streak - 2, 0) * 2, 20);
    const damageDealt = 10 + bonusDamage;
    const isCombo = gameState.streak >= 3;

    triggerFlyingCardAnimation(damageDealt, isCombo, () => {
      // Correct answer damage on impact
      gameState.currentHp = Math.max(0, gameState.currentHp - damageDealt);
      saveProgress();
      updateHealthBar();

      if (gameState.currentHp === 0) {
        awardRubies();
        // [Merge 261126] adventure.js hook: story beats, quests
        document.dispatchEvent(new CustomEvent("ff:boss-defeated", {
          detail: { level: gameState.level, bossName: BOSSES[gameState.currentBossIndex].name }
        }));
        // Boss defeat animation transition
        defeatInProgress = true; // [Jaemin] ignore answers until the next boss has spawned
        bossStageEl.classList.add("boss-defeat");
        battleFeedbackEl.className = "battle-feedback feedback-levelup";
        battleFeedbackEl.textContent = `💥 CRITICAL HIT! Boss defeated!${typoNote}`;

        setTimeout(() => {
          defeatInProgress = false;
          bossStageEl.classList.remove("boss-defeat");
          // Level-up scaling: increase HP by the current tier, refill, and spawn next boss.
          gameState.level += 1;
          gameState.maxHp = bossMaxHpForLevel(gameState.level);
          gameState.currentHp = gameState.maxHp;
          gameState.currentBossIndex = (gameState.level - 1) % BOSSES.length;
          saveProgress();

          renderPlayer();
renderBoss();
          bossStageEl.classList.add("boss-spawn");
          setTimeout(() => bossStageEl.classList.remove("boss-spawn"), 500);

          battleFeedbackEl.textContent = `🎉 Level ${gameState.level} Boss Spawns! Max HP is now ${gameState.maxHp}.`;
        }, 700);
      } else {
        battleFeedbackEl.className = "battle-feedback feedback-hit";
        battleFeedbackEl.textContent = isCombo
          ? `🔥 COMBO x${gameState.streak}! Scaled damage: ${damageDealt} HP dealt (+${bonusDamage})!${typoNote}`
          : `💥 Direct Hit! Boss took ${damageDealt} damage!${typoNote}`;
      }

      // Advance to next flashcard ([Jaemin] T-16: missed cards may come back first)
      gameState.currentCardIndex = getNextCardIndexWithRequeue(deck);
      attackInProgress = false;
      setDeckManagerDisabled(false);
      renderCard();
    });
  } else {
    // Incorrect answer: 0 HP damage, reset combo streak
    gameState.streak = 0;
    saveProgress();
    updateStreakUI();
    battleFeedbackEl.className = "battle-feedback feedback-miss";

    // Trigger screen shake on miss (T-20)
    const battleSceneEl = document.getElementById("battle-scene");
    if (battleSceneEl) {
      battleSceneEl.classList.remove("screen-shake");
      void battleSceneEl.offsetWidth; // force reflow
      battleSceneEl.classList.add("screen-shake");
      setTimeout(() => battleSceneEl.classList.remove("screen-shake"), 360);
    }
    // [Jaemin] T-15: show the correct answer after a miss
    const correctAnswerText = getAcceptedAnswers(currentCard).join(" / ");
    if (deck.length > 1) {
      // Flip the card to its answer, lock it, and require moving on. The typed
      // answer stays in the (disabled) input so it can be compared with the card.
      lockedRevealedCardId = String(currentCard.id);
      queueMissedCard(currentCard); // [Jaemin] T-16: ask this card again later
      answerRevealed = true;
      cardQuestionEl.textContent = correctAnswerText;
      cardQuestionBoxEl.classList.add("answer-revealed");
      revealAnswerButtonEl.textContent = "Show question";
      revealAnswerButtonEl.setAttribute("aria-pressed", "true");
      answerInputEl.disabled = true;
      attackButtonEl.disabled = true;
      battleFeedbackEl.textContent = `❌ Miss! Correct answer: ${correctAnswerText}. Streak reset to 0. Boss took 0 damage. Press Next to continue.`;
      nextCardButtonEl.focus();
    } else {
      // A one-card deck cannot be skipped, so it is not locked.
      battleFeedbackEl.textContent = `❌ Miss! Correct answer: ${correctAnswerText}. Streak reset to 0. Boss took 0 damage.`;
      answerInputEl.select();
    }
  }
}

answerFormEl.addEventListener("submit", handleAnswerSubmit);
revealAnswerButtonEl.addEventListener("click", handleRevealAnswer);
previousCardButtonEl.addEventListener("click", () => handleManualCardNavigation("previous"));
nextCardButtonEl.addEventListener("click", () => handleManualCardNavigation("next"));
openImportButtonEl.addEventListener("click", openImportDialog);
closeImportButtonEl.addEventListener("click", () => importDialogEl.close());
cancelImportButtonEl.addEventListener("click", () => importDialogEl.close());
importFolderSelectEl.addEventListener("change", updateImportNewFolderFields);
importFormEl.addEventListener("submit", handleImportSubmit);
copyImportPromptButtonEl.addEventListener("click", handleCopyImportPrompt);
importDialogEl.addEventListener("click", (event) => {
  if (event.target === importDialogEl) importDialogEl.close();
});
cardOrderModeSelectEl.addEventListener("change", () => {
  const selectedMode = CARD_ORDER_MODES.includes(cardOrderModeSelectEl.value)
    ? cardOrderModeSelectEl.value
    : "ordered";
  cardOrderMode = selectedMode;
  resetShuffledCycle();
});
themeToggleButtonEl.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});
folderSelectEl.addEventListener("change", () => selectFolder(folderSelectEl.value));
newFolderButtonEl.addEventListener("click", () => openFolderEditor("create"));
renameFolderButtonEl.addEventListener("click", () => openFolderEditor("rename"));
folderEditorFormEl.addEventListener("submit", handleFolderEditorSubmit);
cancelFolderButtonEl.addEventListener("click", closeFolderEditor);
cardEditorFormEl.addEventListener("submit", handleCardEditorSubmit);
cancelCardEditButtonEl.addEventListener("click", resetCardEditor);
managedCardListEl.addEventListener("click", handleManagedCardAction);

cardSkinButtons.forEach((button) => {
  button.addEventListener("click", () => selectCardSkin(button.dataset.cardSkinOption));
});
const shopDialog = document.getElementById("shop-dialog");
document.getElementById("btn-open-shop").addEventListener("click", () => {
  shopDialog.showModal();
  renderPlayer();
  renderShop();
  setTimeout(() => {
    if (!shopDialog.open) return;
    renderPlayer();
    renderShop();
  }, 250);
});
document.getElementById("btn-close-shop").addEventListener("click", () => shopDialog.close());
shopDialog.addEventListener("click", (event) => {
  if (event.target === shopDialog) {
    shopDialog.close();
    return;
  }
  const actionButton = event.target.closest("[data-shop-action]");
  if (actionButton?.dataset.shopAction === "reset-level") {
    const feedback = document.getElementById("shop-feedback");
    if (attackInProgress || defeatInProgress) { feedback.textContent = "Wait for the current attack to finish."; return; }
    if (shopState.rubies < 50) { feedback.textContent = "Not enough Rubies yet."; return; }
    shopState.rubies -= 50;
    gameState.level = 1;
    gameState.currentHp = 30;
    gameState.maxHp = 30;
    gameState.currentBossIndex = 0;
    gameState.streak = 0;
    saveShop();
    saveProgress();
    renderPlayer();
renderBoss();
    updateStreakUI();
    feedback.textContent = "Boss level reset to Level 1.";
    renderShop();
    return;
  }
  const outfitBtn = event.target.closest("[data-shop-outfit]");
  if (outfitBtn) {
    const outfitId = outfitBtn.dataset.shopOutfit;
    const outfit = PLAYER_OUTFITS[outfitId];
    if (!outfit) return;
    if (!shopState.ownedOutfits.includes(outfitId)) {
      if (shopState.rubies < outfit.price) {
        document.getElementById("shop-feedback").textContent = "Not enough Rubies yet.";
        return;
      }
      shopState.rubies -= outfit.price;
      shopState.ownedOutfits.push(outfitId);
      saveShop();
    }
    shopState.currentOutfit = outfitId;
    saveShop();
    renderPlayer();
    document.getElementById("shop-feedback").textContent = `${outfit.name} equipped.`;
    renderShop();
    return;
  }
  const button = event.target.closest("[data-shop-skin]"); if (!button) return;
  const skin = button.dataset.shopSkin, price = SHOP_PRICES[skin];
  if (!shopState.owned.includes(skin)) {
    if (shopState.rubies < price) { document.getElementById("shop-feedback").textContent = "Not enough Rubies yet."; return; }
    shopState.rubies -= price; shopState.owned.push(skin); saveShop();
  }
  selectCardSkin(skin); document.getElementById("shop-feedback").textContent = `${skin} selected.`; renderShop();
});

// Initial Render
setTheme(loadTheme(), false);
selectCardSkin(gameState.cardSkin, false);
if (savedProgress.recoveredDefeat) saveProgress();
renderPlayer();
renderBoss();
renderDeckManager();
renderCard();
updateStreakUI();
renderShop();

