# A Survey on World Models for Neurosymbolic Embodied Intelligence

Ashraf Abdul-Muumin · Kaushik Roy · Ruwan Wickramarachchi · Alessandro Oltramari

[Interactive survey](https://kauroy1994.github.io/nesy-world-models/) · [MIND Lab](https://sites.ua.edu/mindlab/) · The University of Alabama and Bosch Research

How does an explicit neural–symbolic interface change the decisions that a world model supports, and what evidence demonstrates that change?

This critical review compares four overlapping architectural families. Each makes a different part of action prediction available to reasoning. Use the same task throughout the comparison. A robot must move a cup from a table to a tray without striking another object.

## Four architectural families

### Symbolic states and neural transitions

Which distinctions must the state preserve?

A planner can use a learned transition to predict that lifting a cup removes its support from the table. If the state treats a stable grasp and a slipping grasp alike, the same operator will predict the same effect in both cases.

Prediction | After lifting, the gripper holds the cup and the table no longer supports it.
Test | Vary grip stability at a fixed object pose. Does the predicted effect or selected action change?
Studies | DeepSym, PDSketch, NSRTs, IVNTR
References | 27,28,29,30

### Object-centric and relational prediction

Which objects participate in the predicted change?

A relation such as “on the tray” must refer to the cup the robot picked up. Tracking identity through occlusion lets the planner check whether the correct object reached the destination.

Prediction | The same cup changes its support relation from table to tray.
Test | Introduce a second cup and briefly occlude the first. Check object identity and the predicted support relation separately.
Studies | Relational DeepSym, VisualPredicator, pix2pred, Cosmos
References | 34,35,36,37

### Differentiable logic and physical modeling

What does a constraint actually establish?

A robot can place a cup correctly after applying excessive force. A training penalty describes behavior on sampled trajectories. A safety claim depends on the physical measurements, the meaning of each predicate and the time available to intervene.

Prediction | Contact force remains within the permitted range throughout the motion.
Test | Compare a terminal observation with a force trace. Check whether the monitor detects a transient violation before intervention becomes impossible.
Studies | PDSketch, Logic Tensor Networks, DeepProbLog, differentiable simulation
References | 28,46,47,49,50

### Hierarchical skills and symbolic planning

What can the planner learn from a skill?

A controller learns how to realize a grasp. A skill model predicts what the grasp will change. When a failure exposes a missing precondition, the planner may learn to reposition an object before attempting the grasp.

Prediction | The effects of grasping and lifting establish the conditions needed for transport and placement.
Test | Give two planners the same recovery skill. Compare invoking it after failure with selecting it in advance on a new arrangement.
Studies | BPNS, SEADS, LEAGUE, ReSYNC
References | 51,33,53,90

## Reading the evidence

### Predictive fidelity

Measure the effect that the decision uses. A correct image of the tray can coexist with an incorrect prediction of which cup the robot holds.

### Decision utility

Separate plans that pass a symbolic check from those that admit feasible motions. Include timeouts and failed refinements when reporting full-task success.

### Transfer

State what changed. More objects, new goal combinations and different surface friction test different capabilities. Record which skills and predicates were available during training.

### Safety

Report completion and violations jointly. A cup can reach the tray after a collision, and a robot can avoid all collisions by refusing to move.

### Resources and interpretation

Report physical trials, simulator steps, labels, supplied rules and planning time separately. Replay the recorded decision with a changed predicate to test whether the explanation identifies a real dependency.

## References

1. D. Ha and J. Schmidhuber. Recurrent World Models Facilitate Policy Evolution. In Proceedings of Advances in Neural Information Processing Systems, volume 31, 2018. [URL](https://papers.nips.cc/paper_files/paper/2018/hash/2de5d16682c3c35007e4e92982f1a2ba-Abstract.html).
2. D. Hafner, T. Lillicrap, I. Fischer, R. Villegas, D. Ha, H. Lee, and J. Davidson. Learning Latent Dynamics for Planning from Pixels. In Proceedings of 36th International Conference on Machine Learning, volume 97, pages 2555–2565. PMLR, 2019. [URL](https://proceedings.mlr.press/v97/hafner19a.html).
3. D. Hafner, T. Lillicrap, J. Ba, and M. Norouzi. Dream to Control: Learning Behaviors by Latent Imagination. In Proceedings of International Conference on Learning Representations, 2020. [URL](https://arxiv.org/abs/1912.01603).
4. D. Hafner, J. Pasukonis, J. Ba, and T. Lillicrap. Mastering diverse control tasks through world models. Nature, 640:647–653, 2025. [doi](https://doi.org/10.1038/s41586-025-08744-2).
5. A. d’Avila Garcez and L.C. Lamb. Neurosymbolic AI: the 3rd wave. Artificial Intelligence Review, 56:12387–12406, 2023. [doi](https://doi.org/10.1007/s10462-023-10448-w).
6. Amit P. Sheth, Kaushik Roy, and Manas Gaur. Neurosymbolic artificial intelligence (why, what, and how). IEEE Intelligent Systems, 38(3):56–62, 2023. [doi](https://doi.org/10.1109/MIS.2023.3268724).
7. M. Alshiekh, R. Bloem, R. Ehlers, B. Könighofer, S. Niekum, and U. Topcu. Safe Reinforcement Learning via Shielding. Proceedings of the AAAI Conference on Artificial Intelligence, 32:2669–2678, 2018. [doi](https://doi.org/10.1609/aaai.v32i1.11797).
8. B. Schölkopf, F. Locatello, S. Bauer, N.R. Ke, N. Kalchbrenner, A. Goyal, and Y. Bengio. Toward Causal Representation Learning. Proceedings of the IEEE, 109: 612–634, 2021. [doi](https://doi.org/10.1109/JPROC.2021.3058954).
9. P. de Haan, D. Jayaraman, and S. Levine. Causal Confusion in Imitation Learning. In Proceedings of Advances in Neural Information Processing Systems, volume 32, 2019.
10. X. Li, X. He, L. Zhang, M. Wu, X. Li, and Y. Liu. A Comprehensive Survey on World Models for Embodied AI. arXiv preprint arXiv:2510.16732, version 3, 2025.
11. N. Yao, H. Wang, C. Cheng, Z. Chen, W. Li, J. Lyu, L. Shen, P. Zhao, Z. Lu, G. Huang, et al. World Models for Embodied Intelligence: From Plausible to Controllable to Actionable. arXiv preprint arXiv:2609.16697, 2026. [URL](https://arxiv.org/abs/2609.16697).
12. K. Acharya, W. Raza, C.M.J.M. Dourado Jr., A. Velasquez, and H. Song. Neurosymbolic Reinforcement Learning and Planning: A Survey. IEEE Transactions on Artificial Intelligence, 5:1939–1953, 2024. [doi](https://doi.org/10.1109/TAI.2023.3311428).
13. B. Hou, G. Li, J. Jia, T. An, X. Guo, S. Leng, H. Geng, Y. Ze, T. Harada, P. Torr, et al. World Model for Robot Learning: A Comprehensive Survey. arXiv preprint arXiv:2605.00080, 2026. [URL](https://arxiv.org/abs/2605.00080).
14. Y. Huang, B. Hedegaard, N. Shah, S. Srivastava, G. Konidaris, and T. Silver. Learning By and For Task and Motion Planning: A Survey. Author manuscript, 2026. [URL](https://prpl-group.com/tamp-learning-survey.pdf).
15. Yuxin Zi, Kaushik Roy, and Amit Sheth. Cognitive neurosymbolic artificial intelligence for complex decision-making: Integrating foundation models, cognitive architectures, and knowledge. IEEE Intelligent Systems, 40(3):16–22, 2025. [doi](https://doi.org/10.1109/MIS.2025.3561487).
16. Kaushik Roy, Siyu Wu, and Alessandro Oltramari. Enhancing foundation model-based reasoning with neuro-symbolic cognitive methods. In Handbook on Neurosymbolic AI and Knowledge Graphs. IOS Press, 2025. [doi](https://doi.org/10.3233/FAIA250228).
17. Kaushik Roy, Alessandro Oltramari, Yuxin Zi, Chathurangi Shyalika, Vignesh Narayanan, and Amit Sheth. Causal event graph-guided language-based spatiotemporal question answering. In Proceedings of the AAAI Symposium Series, volume 3, pages 227–233, 2024. [doi](https://doi.org/10.1609/aaaiss.v3i1.31204).
18. Kaushik Roy. Process-Grounded Knowledge-Infused Learning and Decision Making. PhD thesis, University of South Carolina, 2025. [URL](https://scholarcommons.sc.edu/etd/8563/).
19. Amit Sheth, Vedant Khandelwal, Kaushik Roy, Vishal Pallagani, and Megha Chakraborty. Neurosymbolic knowledge-grounded planning and reasoning in artificial intelligence systems. IEEE Intelligent Systems, 40(2):27–34, 2025. [doi](https://doi.org/10.1109/MIS.2025.3544943).
20. L.P. Kaelbling, M.L. Littman, and A.R. Cassandra. Planning and acting in partially observable stochastic domains. Artificial Intelligence, 101:99–134, 1998. [doi](https://doi.org/10.1016/S0004-3702(98)00023-X).
21. R.S. Sutton, D. Precup, and S. Singh. Between MDPs and semi-MDPs: A framework for temporal abstraction in reinforcement learning. Artificial Intelligence, 112:181– 211, 1999. [doi](https://doi.org/10.1016/S0004-3702(99)00052-1).
22. Revathy Venkataramanan, Kaushik Roy, Kanak Raj, Renjith Prasad, Yuxin Zi, Vignesh Narayanan, and Amit Sheth. Cook-gen: Robust generative modeling of cooking actions from recipes. In 2023 IEEE International Conference on Systems, Man, and Cybernetics (SMC), 2023. [doi](https://doi.org/10.1109/SMC53992.2023.10394432).
23. C. Gelada, S. Kumar, J. Buckman, O. Nachum, and M.G. Bellemare. DeepMDP: Learning Continuous Latent Space Models for Representation Learning. In Proceedings of 36th International Conference on Machine Learning, volume 97, pages 2170–2179. PMLR, 2019. [URL](https://proceedings.mlr.press/v97/gelada19a.html).
24. Amit P. Sheth, Manas Gaur, Kaushik Roy, Revathy Venkataramanan, and Vedant Khandelwal. Process Knowledge-Infused AI: Toward User-Level Explainability, Interpretability, and Safety. IEEE Internet Computing, 26(5):76–84, 2022. [doi](https://doi.org/10.1109/MIC.2022.3182349).
25. Kaushik Roy, Manas Gaur, Misagh Soltani, Vipula Rawte, Ashwin Kalyan, and Amit Sheth. ProKnow: Process knowledge for safety constrained and explainable question generation for mental health diagnostic assistance. Frontiers in Big Data, 5:1056728, 2023. [doi](https://doi.org/10.3389/fdata.2022.1056728).
26. Kaushik Roy, Yuxin Zi, Manas Gaur, Jinendra Malekar, Qi Zhang, Vignesh Narayanan, and Amit Sheth. Process Knowledge-Infused Learning for Clinician-Friendly Explanations. In Proceedings of the AAAI Symposium Series, volume 1, pages 154–160, 2023. [doi](https://doi.org/10.1609/aaaiss.v1i1.27494).
27. A. Ahmetoglu, M.Y. Seker, J. Piater, E. Oztop, and E. Ugur. DeepSym: Deep Symbol Generation and Rule Learning for Planning from Unsupervised Robot Interaction. Journal of Artificial Intelligence Research, 75:709–745, 2022. [doi](https://doi.org/10.1613/jair.1.13754).
28. J. Mao, T. Lozano-Pérez, J. Tenenbaum, and L. Kaelbling. PDSketch: Integrated Domain Programming, Learning, and Planning. In Proceedings of Advances in Neural Information Processing Systems, volume 35, pages 36972–36984, 2022. [doi](https://doi.org/10.52202/068431-2679).
29. R. Chitnis, T. Silver, J.B. Tenenbaum, T. Lozano-Pérez, and L.P. Kaelbling. Learning Neuro-Symbolic Relational Transition Models for Bilevel Planning. In Proceedings of IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), pages 4166–4173, 2022. [doi](https://doi.org/10.1109/IROS47612.2022.9981440).
30. B. Li, T. Silver, S. Scherer, and A.G. Gray. Bilevel Learning for Bilevel Planning. In Proceedings of Robotics: Science and Systems XXI, 2025. [doi](https://doi.org/10.15607/RSS.2025.XXI.043).
31. M. Asai, H. Kajino, A. Fukunaga, and C. Muise. Classical Planning in Deep Latent Space. Journal of Artificial Intelligence Research, 74:1599–1686, 2022. [doi](https://doi.org/10.1613/jair.1.13768).
32. A. Li and T. Silver. Embodied Active Learning of Relational State Abstractions for Bilevel Planning. In Proceedings of 2nd Conference on Lifelong Learning Agents, volume 232, pages 358–375. PMLR, 2023. [URL](https://proceedings.mlr.press/v232/li23a.html).
33. J. Achterhold, M. Krimmel, and J. Stueckler. Learning Temporally Extended Skills in Continuous Domains as Symbolic Actions for Planning. In Proceedings of 6th Conference on Robot Learning, volume 205, pages 225–236. PMLR, 2023. [URL](https://proceedings.mlr.press/v205/achterhold23a.html).
34. A. Ahmetoglu, E. Oztop, and E. Ugur. Symbolic Manipulation Planning With Discovered Object and Relational Predicates. IEEE Robotics and Automation Letters, 10:1968–1975, 2025. [doi](https://doi.org/10.1109/LRA.2025.3527338).
35. Y. Liang, N. Kumar, H. Tang, A. Weller, J.B. Tenenbaum, T. Silver, J.F. Henriques, and K. Ellis. VisualPredicator: Learning Abstract World Models with Neuro-Symbolic Predicates for Robot Planning. International Conference on Learning Representations, 2025. [URL](https://proceedings.iclr.cc/paper_files/paper/2025/hash/975db59bfa6eba2175a410f6afcecd99-Abstract-Conference.html).
36. A. Athalye, N. Kumar, T. Silver, Y. Liang, J. Wang, T. Lozano-Pérez, and L.P. Kaelbling. From Pixels to Predicates: Learning Symbolic World Models via Pretrained VLMs. IEEE Robotics and Automation Letters, 11:4002–4009, 2026. [doi](https://doi.org/10.1109/LRA.2026.3662533).
37. A. Sehgal, A. Grayeli, J.J. Sun, and S. Chaudhuri. Neurosymbolic Grounding for Compositional World Models. In Proceedings of International Conference on Learning Representations, 2024. [URL](https://arxiv.org/abs/2310.12690).
38. T. Kipf, E. Fetaya, K.C. Wang, M. Welling, and R. Zemel. Neural Relational Inference for Interacting Systems. In Proceedings of 35th International Conference on Machine Learning, volume 80, pages 2688–2697, 2018. [URL](https://proceedings.mlr.press/v80/kipf18a.html).
39. A. Sanchez-Gonzalez, N. Heess, J.T. Springenberg, J. Merel, M. Riedmiller, R. Hadsell, and P. Battaglia. Graph Networks as Learnable Physics Engines for Inference and Control. In Proceedings of 35th International Conference on Machine Learning, volume 80, pages 4470–4479, 2018. [URL](https://proceedings.mlr.press/v80/sanchez-gonzalez18a.html).
40. A. Sanchez-Gonzalez, J. Godwin, T. Pfaff, R. Ying, J. Leskovec, and P. Battaglia. Learning to Simulate Complex Physics with Graph Networks. In Proceedings of 37th International Conference on Machine Learning, volume 119, pages 8459–8468, 2020. [URL](https://proceedings.mlr.press/v119/sanchez-gonzalez20a.html).
41. T. Kipf, E. van der Pol, and M. Welling. Contrastive Learning of Structured World Models. In Proceedings of International Conference on Learning Representations, 2020. [URL](https://arxiv.org/abs/1911.12247).
42. K. Yi, C. Gan, Y. Li, P. Kohli, J. Wu, A. Torralba, and J.B. Tenenbaum. CLEVRER: Collision Events for Video Representation and Reasoning. In Proceedings of International Conference on Learning Representations, 2020. [URL](https://arxiv.org/abs/1910.01442).
43. Z. Chen, J. Mao, J. Wu, K.Y.K. Wong, J.B. Tenenbaum, and C. Gan. Grounding Physical Concepts of Objects and Events Through Dynamic Visual Reasoning. In Proceedings of International Conference on Learning Representations, 2021. [URL](https://arxiv.org/abs/2103.16564).
44. R. van Bergen, J. Hübotter, A. Lago, and P. Lanillos. Object-centric proto-symbolic behavioural reasoning from pixels. Neural Networks, 197:108407, 2026. [doi](https://doi.org/10.1016/j.neunet.2025.108407).
45. S. James, B. Rosman, and G. Konidaris. Autonomous Learning of Object-Centric Abstractions for High-Level Planning. In Proceedings of International Conference on Learning Representations, 2022.
46. S. Badreddine, A. d’Avila Garcez, L. Serafini, and M. Spranger. Logic Tensor Networks. Artificial Intelligence, 303:103649, 2022. [doi](https://doi.org/10.1016/j.artint.2021.103649).
47. R. Manhaeve, S. Dumancic, A. Kimmig, T. Demeester, and L. De Raedt. DeepProbLog: Neural Probabilistic Logic Programming. In Proceedings of Advances in Neural Information Processing Systems, volume 31, 2018.
48. H. Dong, J. Mao, T. Lin, C. Wang, L. Li, and D. Zhou. Neural Logic Machines. In Proceedings of International Conference on Learning Representations, 2019.
49. Y. Hu, L. Anderson, T.M. Li, Q. Sun, N. Carr, J. Ragan-Kelley, and F. Durand. DiffTaichi: Differentiable Programming for Physical Simulation. In Proceedings of International Conference on Learning Representations, 2020.
50. O. Arriaga, R.C. Adam, M. Laux, L. Gutzeit, M. Ragni, J. Peters, and F. Kirchner. Bayesian Inverse Physics for Neuro-Symbolic Robot Learning. In Proceedings of 19th International Conference on Neurosymbolic Learning and Reasoning, volume 284, pages 854–872. PMLR, 2025. [URL](https://proceedings.mlr.press/v284/arriaga25a.html).
51. T. Silver, A. Athalye, J.B. Tenenbaum, T. Lozano-Pérez, and L.P. Kaelbling. Learning Neuro-Symbolic Skills for Bilevel Planning. In Proceedings of 6th Conference on Robot Learning, volume 205, pages 701–714. PMLR, 2023. [URL](https://proceedings.mlr.press/v205/silver23a.html).
52. T. Silver, R. Chitnis, N. Kumar, W. McClinton, T. Lozano-Pérez, L. Kaelbling, and J.B. Tenenbaum. Predicate Invention for Bilevel Planning. Proceedings of the AAAI Conference on Artificial Intelligence, 37:12120–12129, 2023. [doi](https://doi.org/10.1609/aaai.v37i10.26429).
53. S. Cheng and D. Xu. LEAGUE: Guided Skill Learning and Abstraction for Long-Horizon Manipulation. IEEE Robotics and Automation Letters, 8:6451–6458, 2023. [URL](https://arxiv.org/abs/2210.12631).
54. L. Keller, D. Tanneberg, and J. Peters. Neuro-Symbolic Imitation Learning: Discovering Symbolic Abstractions for Skill Learning. In Proceedings of IEEE International Conference on Robotics and Automation (ICRA), pp, 2025. [doi](https://doi.org/10.1109/ICRA55743.2025.11127692).
55. P. Lorang, H. Lu, J. Huemer, P. Zips, and M. Scheutz. Few-Shot Neuro-Symbolic Imitation Learning for Long-Horizon Planning and Acting. In Proceedings of 9th Conference on Robot Learning, volume 305, pages 2501–2518. PMLR, 2025. [URL](https://proceedings.mlr.press/v305/lorang25a.html).
56. W. Choi, J. Park, S. Ahn, D. Lee, and H. Woo. NeSyC: A Neuro-Symbolic Continual Learner for Complex Embodied Tasks in Open Domains. In Proceedings of International Conference on Learning Representations, 2025. [URL](https://arxiv.org/abs/2503.00870).
57. S. Ahn, W. Choi, J. Lee, J. Park, and H. Woo. Towards Reliable Code-as-Policies: A Neuro-Symbolic Framework for Embodied Task Planning. In Proceedings of Advances in Neural Information Processing Systems, volume 38, 2025. [doi](https://doi.org/10.52202/085713-2533).
58. Vishal Pallagani, Bharath Chandra Muppasani, Kaushik Roy, Francesco Fabiano, Andrea Loreggia, Keerthiram Murugesan, Biplav Srivastava, Francesca Rossi, Lior Horesh, and Amit P. Sheth. On the prospects of incorporating large language models (llms) in automated planning and scheduling (aps). In Proceedings of the International Conference on Automated Planning and Scheduling, volume 34, pages 432–444, 2024. [doi](https://doi.org/10.1609/icaps.v34i1.31503).
59. Aniruddha Chattopadhyay, Raj Dandekar, and Kaushik Roy. Learning and reasoning with model-grounded symbolic artificial intelligence systems. In Proceedings of the 19th International Conference on Neurosymbolic Learning and Reasoning, volume 284 of Proceedings of Machine Learning Research, pages 957–976. PMLR, 2025. [URL](https://proceedings.mlr.press/v284/chattopadhyay25a.html).
60. Amit Sheth, Vishal Pallagani, and Kaushik Roy. Neurosymbolic AI for Enhancing Instructability in Generative AI. IEEE Intelligent Systems, 39(5):5–11, 2024. [doi](https://doi.org/10.1109/MIS.2024.3441128).
61. B. Ichter, A. Brohan, Y. Chebotar, C. Finn, K. Hausman, A. Herzog, D. Ho, J. Ibarz, A. Irpan, E. Jang, et al. Do As I Can, Not As I Say: Grounding Language in Robotic Affordances. In Proceedings of 6th Conference on Robot Learning, volume 205, pages 287–318. PMLR, 2023. [URL](https://proceedings.mlr.press/v205/ichter23a.html).
62. D. Driess, F. Xia, M.S.M. Sajjadi, C. Lynch, A. Chowdhery, B. Ichter, A. Wahid, J. Tompson, Q. Vuong, T. Yu, et al. PaLM-E: An Embodied Multimodal Language Model. In Proceedings of 40th International Conference on Machine Learning, volume 202, pages 8469–8488. PMLR, 2023. [URL](https://proceedings.mlr.press/v202/driess23a.html).
63. B. Zitkovich, T. Yu, S. Xu, P. Xu, T. Xiao, F. Xia, J. Wu, P. Wohlhart, S. Welker, A. Wahid, et al. RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control. In Proceedings of 7th Conference on Robot Learning, volume 229, pages 2165–2183. PMLR, 2023. [URL](https://proceedings.mlr.press/v229/zitkovich23a.html).
64. M. Albinhassan, Y. Feng, A. Russo, and P. Madhyastha. Neurosymbolic Embodied Agents. arXiv preprint arXiv:2608.16794, 2026. [URL](https://arxiv.org/abs/2608.16794).
65. T. Silver, R. Chitnis, J.B. Tenenbaum, L.P. Kaelbling, and T. Lozano-Pérez. Learning Symbolic Operators for Task and Motion Planning. In Proceedings of IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), volume 2021, 2021. [doi](https://doi.org/10.1109/IROS51168.2021.9635941).
66. N. Shah, J. Nagpal, and S. Srivastava. From Real World to Logic and Back: Learning Generalizable Relational Concepts For Long Horizon Robot Planning. In Proceedings of 9th Conference on Robot Learning, volume 305, pages 5362–5434. PMLR, 2025. [URL](https://proceedings.mlr.press/v305/shah25a.html).
67. A. Capitanelli and F. Mastrogiovanni. A framework for neurosymbolic robot action planning using large language models. Frontiers in Neurorobotics 18, 1342786. fnbot.2024.1342786, 2024. [doi](https://doi.org/10.3389/fnbot.2024.1342786).
68. T. Silver, R. Chitnis, A. Curtis, J.B. Tenenbaum, T. Lozano-Pérez, and L.P. Kaelbling. Planning with Learned Object Importance in Large Problem Instances using Graph Neural Networks. Proceedings of the AAAI Conference on Artificial Intelligence, 35:11962–11971, 2021. [doi](https://doi.org/10.1609/aaai.v35i13.17421).
69. D.J. Agravante, D. Kimura, M. Tatsubori, A. Munawar, and A. Gray. Learning Neuro-Symbolic World Models with Conversational Proprioception. In Proceedings of 61st Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 648–656, 2023. [doi](https://doi.org/10.18653/v1/2023.acl-short.57).
70. J. Huang, W. Chen, Z. Li, O. Pang, X. Hu, L. Zhang, Y. Hu, M. Coates, T. Cao, X. Quan, et al. H-WM: Robotic Task and Motion Planning Guided by Hierarchical World Model. arXiv preprint arXiv:2602.11291, version 3, 2026. [URL](https://arxiv.org/abs/2602.11291).
71. Amit P. Sheth, Kaushik Roy, Revathy Venkataramanan, Venkatesan Nadimuthu, and Chathurangi Shyalika. Composite AI With Custom, Compact, Neurosymbolic Models: The Emergent Enterprise Artificial Intelligence Paradigm. IEEE Internet Computing, 29(2):37–49, 2025. [doi](https://doi.org/10.1109/MIC.2025.3570554).
72. E. Todorov, T. Erez, and Y. Tassa. MuJoCo: A physics engine for model-based control. In Proceedings of IEEE/RSJ International Conference on Intelligent Robots and Systems, volume 2012, pages 5026–5033, 2012. [doi](https://doi.org/10.1109/IROS.2012.6386109).
73. E. Kolve, R. Mottaghi, W. Han, E. VanderBilt, L. Weihs, A. Herrasti, M. Deitke, K. Ehsani, D. Gordon, Y. Zhu, et al. AI2-THOR: An Interactive 3D Environment for Visual AI. arXiv preprint arXiv:1712.05474, 2017. [URL](https://arxiv.org/abs/1712.05474).
74. X. Puig, K. Ra, M. Boben, J. Li, T. Wang, S. Fidler, and A. Torralba. VirtualHome: Simulating Household Activities via Programs. In Proceedings of IEEE Conference on Computer Vision and Pattern Recognition, pages 8494–8502, 2018. [doi](https://doi.org/10.1109/CVPR.2018.00886).
75. M. Shridhar, J. Thomason, D. Gordon, Y. Bisk, W. Han, R. Mottaghi, L. Zettlemoyer, and D. Fox. ALFRED: A Benchmark for Interpreting Grounded Instructions for Everyday Tasks. In Proceedings of IEEE/CVF Conference on Computer Vision and Pattern Recognition, pages 10740–10749, 2020.
76. S. Srivastava, C. Li, M. Lingelbach, R. Martín-Martín, F. Xia, K.E. Vainio, Z. Lian, C. Gokmen, S. Buch, K. Liu, et al. BEHAVIOR: Benchmark for Everyday Household Activities in Virtual, Interactive, and Ecological Environments. In Proceedings of 5th Conference on Robot Learning, volume 164, pages 477–490, 2022. [URL](https://proceedings.mlr.press/v164/srivastava22a.html).
77. C. Li, R. Zhang, J. Wong, C. Gokmen, S. Srivastava, R. Martín-Martín, C. Wang, G. Levine, M. Lingelbach, J. Sun, et al. BEHAVIOR-1K: A Benchmark for Embodied AI with 1,000 Everyday Activities and Realistic Simulation. In Proceedings of 6th Conference on Robot Learning, volume 205, pages 80–93, 2023. [URL](https://proceedings.mlr.press/v205/li23a.html).
78. J. Gu, F. Xiang, X. Li, Z. Ling, X. Liu, T. Mu, Y. Tang, S. Tao, X. Wei, Y. Yao, et al. ManiSkill2: A Unified Benchmark for Generalizable Manipulation Skills. In Proceedings of International Conference on Learning Representations, 2023.
79. B. Liu, Y. Zhu, C. Gao, Y. Feng, Q. Liu, Y. Zhu, and P. Stone. LIBERO: Benchmarking Knowledge Transfer for Lifelong Robot Learning. In Proceedings of Advances in Neural Information Processing Systems, volume 36, 2023. [doi](https://doi.org/10.52202/075280-1939).
80. Rongxu Cui, Zongzheng Zhang, Jingrui Pang, Haohan Chi, Jinbang Guo, Saining Zhang, Shaoxuan Xie, Xin Jin, Yao Mu, Jiaolong Yang, Guocai Yao, Xianyuan Zhan, Ya-Qin Zhang, and Hao Zhao. LIBERO-Safety: A Comprehensive Benchmark for Physical and Semantic Safety in Vision-Language-Action Models. Accepted to ECCV 2026; arXiv:2606.23686, 2026. [URL](https://arxiv.org/abs/2606.23686).
81. Jialiang Fan, Weizhe Xu, Zijun Wang, Oleg Sokolsky, Insup Lee, and Fanxin Kong. SafeVLA-Bench: A Benchmark for the Success–Safety Gap in Vision-Language-Action Models. arXiv preprint arXiv:2606.00773, 2026. [URL](https://arxiv.org/abs/2606.00773).
82. M. Savva, A. Kadian, O. Maksymets, Y. Zhao, E. Wijmans, B. Jain, J. Straub, J. Liu, V. Koltun, J. Malik, et al. Habitat: A Platform for Embodied AI Research. In Proceedings of IEEE/CVF International Conference on Computer Vision, pages 9339–9347, 2019.
83. Kaushik Roy, Qi Zhang, Manas Gaur, and Amit P. Sheth. Knowledge infused policy gradients with upper confidence bound for relational bandits. In Machine Learning and Knowledge Discovery in Databases: Research Track, pages 35–50, 2021. [doi](https://doi.org/10.1007/978-3-030-86486-6_3).
84. J. Bruce, M.D. Dennis, A. Edwards, J. Parker-Holder, Y. Shi, E. Hughes, M. Lai, A. Mavalankar, R. Steigerwald, C. Apps, et al. Genie: Generative Interactive Environments. In Proceedings of 41st International Conference on Machine Learning, volume 235, pages 4603–4623. PMLR, 2024. [URL](https://proceedings.mlr.press/v235/bruce24a.html).
85. Amit Sheth and Kaushik Roy. Neurosymbolic value-inspired artificial intelligence (why, what, and how). IEEE Intelligent Systems, 39(1):5–11, 2024. [doi](https://doi.org/10.1109/MIS.2023.3344353).
86. Chathurangi Shyalika, Kaushik Roy, Renjith Prasad, Fadi El Kalach, Yuxin Zi, Priya Mittal, Vignesh Narayanan, Ramy Harik, and Amit Sheth. Ri2ap: Robust and interpretable 2d anomaly prediction in assembly pipelines. Sensors, 24(10): 3244, 2024. [doi](https://doi.org/10.3390/s24103244).
87. S. Harnad. The symbol grounding problem. Physica D: Nonlinear Phenomena, 42: 335–346, 1990. [doi](https://doi.org/10.1016/0167-2789(90)90087-6).
88. Revathy Venkataramanan, Aalap Tripathy, Tarun Kumar, Sergey Serebryakov, Annmary Justine, Arpit Shah, Suparna Bhattacharya, Martin Foltin, Paolo Faraboschi, Kaushik Roy, and Amit Sheth. Constructing a metadata knowledge graph as an atlas for demystifying AI pipeline optimization. Frontiers in Big Data, 7:1476506, 2025. [doi](https://doi.org/10.3389/fdata.2024.1476506). Published online 7 January 2025; journal volume dated 2024.
89. R. Wickramarachchi, J. Francis, and A. Oltramari. Embodied Neuro-symbolic AI: Making Robot Behavior Auditable, Safe, and Scalable. arXiv preprint arXiv:2611.31488, 2026. [URL](https://arxiv.org/abs/2611.31488).
90. B. Li, M. Mishra, Y. Isabel Liu, S. Tao, N. Kumar, A. Gray, R. Wickramarachchi, J. Francis, S. Scherer, and T. Silver. Recover, Discover, Plan: Learning Skills and Concepts from Robot Failures. arXiv preprint arXiv:2606.18328, 2026. [URL](https://arxiv.org/abs/2606.18328).

## About this website

The interactive guide reads its text, examples and bibliography directly from this README. The four illustrations are schematic. The references follow the manuscript numbering. This is a narrative review and the studies do not share a common performance ranking.

To preview locally, run `python -m http.server 8000` in the repository and open http://localhost:8000. Edit this README to update the website. Keep the family headings, study fields and reference numbers in their existing format.
