import nationalCImg from '../../data/awards/模糊图/2021_National_College_Computer_Challenge_C_2nd_Prize.jpg'
import speechImg from '../../data/awards/模糊图/BUCT_Speech_Contest_Excellence_Award.jpg'
import openvinoImg from '../../data/awards/模糊图/BUCT_Intel_OpenVINO_AI_Vision_Camp_Completion_Certificate.jpg'
import programmingImg from '../../data/awards/模糊图/BUCT_Programming_Team_Competition_Third_Prize.jpg'
import mentalHealthImg from '../../data/awards/模糊图/BUCT_Mental_Health_Festival_First_Prize.jpg'

export const awardIds = [
  'speech-2023',
  'national-c-2022',
  'openvino-2021',
  'programming-team-2021',
  'mental-health-2021',
]

export const awardMeta = {
  'speech-2023': {
    period: '2023.04',
    image: speechImg,
    filename: 'BUCT_Speech_Contest_Excellence_Award.jpg',
  },
  'national-c-2022': {
    period: '2022.01',
    image: nationalCImg,
    filename: '2021_National_College_Computer_Challenge_C_2nd_Prize.jpg',
  },
  'openvino-2021': {
    period: '2021.10',
    image: openvinoImg,
    filename: 'BUCT_Intel_OpenVINO_AI_Vision_Camp_Completion_Certificate.jpg',
  },
  'programming-team-2021': {
    period: '2021.06',
    image: programmingImg,
    filename: 'BUCT_Programming_Team_Competition_Third_Prize.jpg',
  },
  'mental-health-2021': {
    period: '2021.06',
    image: mentalHealthImg,
    filename: 'BUCT_Mental_Health_Festival_First_Prize.jpg',
  },
}
