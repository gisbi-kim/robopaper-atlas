// IEEE Robotics & Automation Magazine 33(4), December 2026, pp. 6–216.
// Match final issue metadata by DOI, preserving citations and word-book indices.
const ramDecember2026 = new Map([
  ["10.1109/mra.2025.3631570", ["6-16", "A Reproducible Benchmarking Methodology to Assess Robotic Locomotion Over Irregular Terrains: A Practical and Scalable Approach", "David Rodriguez-Cianca; Paulino Sendin; Giuseppe Alfonso; Davide De Benedittis; Simone Tolomei; Franco Angelini; Manolo Garabini; Diego Torricelli"]],
  ["10.1109/mra.2025.3616737", ["17-29", "Transendoscopic Telerobotic System: Heterogeneous Flexible Manipulators for Bimanual Endoscopic Submucosal Dissection", "Huxin Gao; Xiaoxiao Yang; Tao Zhang; Xiao Xiao; Changsheng Li; Max Q.‐H. Meng; Xiuli Zuo; Yanqing Li; Hongliang Ren"]],
  ["10.1109/mra.2025.3631571", ["30-40", "Reinforcement Learning for Robust Athletic Intelligence: Lessons Learned From the Second AI Olympics With RealAIGym Competition", "Felix Wiebe; Niccolò Turcato; Alberto Dalla Libera; Jean Seong Bjorn Choe; Bumkyu Choi; Tim Lukas Faust; Habib Maraqten; Erfan Aghadavoodi; Marco Cali; Alberto Sinigaglia; Giulio Giacomuzzo; Ruggero Carli; Diego Romeres; Jong-kook Kim; Gian Antonio Susto; Shubham Vyas; Dennis Mronga; Boris Belousov; Jan Peters; Frank Kirchner; Shivesh Kumar"]],
  ["10.1109/mra.2026.3650854", ["41-51", "Robust Teleoperation of an Anthropomorphic Robotic Hand Through Gesture Classification and Continuous Mapping: Benchmarking Intuitive Control Across Users, Disturbances, and Objects", "Cheng Pan; Kai Junge; Josie Hughes"]],
  ["10.1109/mra.2025.3639792", ["52-68", "Heterogeneous Multirobot Team: Maritime Inspection and Intervention in Global Navigation Satellite System-Denied Scenarios", "Barbara Arbanas Ferreira; Antun Ivanovic; Marijana Peti; Luka Mandić; Matko Batoš; Jakob Domislović; Goran Vasiljević; Juraj Obradović; Fausto Ferreira; Frano Petric; Antonella Barišić-Kulaš; Marko Car; Jurica Goričanec; Natko Kraševac; Marko Križmančić; Ivan Lončar; Lovro Marković; Robert Milijaš; Dario Stuhne; Matko Orsag; Stjepan Bogdan; Nikola Mišković"]],
  ["10.1109/mra.2025.3642762", ["69-79", "MAPF-HD: Multi-Agent Path Finding in High-Density Environments", "Hiroya Makino; Seigo Ito"]],
  ["10.1109/mra.2026.3650851", ["80-90", "ROGIBOT: Development of a Dual-Arm Autonomous Container Unloading Robot System for Various Logistics Packages", "Eugene Auh; Ilho Oh; Janghoon Lee; Nabih Pico; Yeongjae Park; Jae Hyuck Jang; Haneol Lee; Altair Coutinho; Jongsam Park; Byungtaek Jung; Seongyong Koo; Kyung-Hoon Kim; Hugo Rodrigue; Hyungpil Moon"]],
  ["10.1109/mra.2026.3693142", ["91-99", "Toward a Soft Robotic Gripper Integrating High Force Grasping and Dexterous Manipulation: The SOFRo Gripper", "Sinyoung Lee; Genesung Kang; Hong-Min Kim; Dongjun Shin"]],
  ["10.1109/mra.2026.3683248", ["100-110", "A Wormlike Robot for Ferromagnetic Surface Inspection: A Novel System Inspired by Caterpillars", "Parisa Parhami; Mohammad Hossein Salehpour; Hamed Hamzeh; Rezvan Nasiri; Hadi Moradi"]],
  ["10.1109/mra.2026.3683252", ["111-122", "When Digital Twins Meet Large Language Models: Realistic, Interactive, and Editable Simulation for Autonomous Driving", "Tanmay Vilas Samak; Chinmay Vilas Samak; Bing Li; Venkat Krovi"]],
  ["10.1109/mra.2026.3683271", ["123-135", "Confined Space Underwater Positioning Using Collaborative Robots: A Proposed System", "Xueliang Cheng; Kanzhong Yao; Andrew West; Simon Watson; Ognjen Marjanović; Barry Lennox; Keir Groves"]],
  ["10.1109/mra.2026.3683315", ["136-148", "A Haptics-Enabled Training System for Robot-Assisted Surgery: From Design to Integration", "Giulia Pagnanelli; Leonardo Marcello; Marina Carbone; Rosanna M. Viglialoro; Sara Condino; Tommaso Simoncini; Andrea Giannini; Matteo Bianchi"]],
  ["10.1109/mra.2026.3687283", ["149-159", "Hierarchical Planning With Object Keypoint-Axis Constraints for Robotic Manipulation: Proposing the PORM Framework", "Xinyi Yu; Jiajie He; Linlin Ou; Chenhao Zhu; Jingtao Rong"]],
  ["10.1109/mra.2026.3693135", ["160-172", "Unveiling the Potential of iMarkers: Invisible Fiducial Markers for Advanced Robotics", "Ali Tourani; Deniz Işınsu Avşar; Hriday Bavle; José Luis Sánchez-López; Jan P. F. Lagerwall; Holger Voos"]],
  ["10.1109/mra.2026.3702091", ["173-183", "Space–Land–Ocean Coordination Robotics System: Definition, Case Study, and Outlook", "Pengyu Wang; Hin Wang Lin; Jiankun Wang; Ling Shi; Max Q.‐H. Meng"]],
  ["10.1109/mra.2026.3703696", ["184-195", "Event-Based Optical Marker Systems: A Survey", "Nafiseh Jabbari Tofighi; Maxime Robic; Fabio Morbidi; Pascal Vasseur"]],
  ["10.1109/mra.2026.3711518", ["196-208", "Recent Advances in Robot-Assisted Flexible Bronchoscopy: A Review", "Qingyu Bu; Yuanqing Dong; Yuhao Shi; Dezhi Song; Toshio Fukuda; Chaoyang Shi"]],
  ["10.1109/mra.2025.3639796", ["209-216", "One-Click Reproducibility of Robotics Software: A Graphical Workflow Solution", "Enric Cervera"]],
]);
for (const row of ALL) {
  if (row[0] !== 'RAM') continue;
  const entry = ramDecember2026.get((row[5] || '').toLowerCase());
  if (!entry) continue;
  const [span, title, authors] = entry;
  const [first, last] = span.split('-').map(Number);
  row[1] = 2026;
  row[2] = title;
  row[3] = authors;
  row[7] = last - first + 1;
}
