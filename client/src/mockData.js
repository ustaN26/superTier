const mockData = {
    template: {
      title: 'Classement des personnages One Piece',
      mainTheme: 'Impact sur l-histoire',
      creator: 'SuperUser',
      tags: ['anime', 'one piece'],
      type: 'character',
      tierDefinitions: [
        { id: 'S', name: 'S', color: '#ff7f7f', score: 10 },
        { id: 'A', name: 'A', color: '#ffbf7f', score: 8 },
        { id: 'B', name: 'B', color: '#ffff7f', score: 6 },
        { id: 'C', name: 'C', color: '#7fff7f', score: 4 },
        { id: 'D', name: 'D', color: '#7fbfff', score: 2 },
      ],
      scoreBoundaries: {
        'S': 9,
        'A': 7,
        'B': 5,
        'C': 3,
        'D': 1
      },
      subThemes: [
        { id: 'st1', name: 'Puissance', weight: 1.5 },
        { id: 'st2', name: 'Design', weight: 0.8 },
        { id: 'st3', name: 'Histoire', weight: 1.2 },
      ],
    },
    elements: [
      { id: 'e1', name: 'Luffy', imageUrl: `${process.env.PUBLIC_URL}/images/luffy.png`, info: 'Capitaine de l\'équipage du Chapeau de Paille.' },
      { id: 'e2', name: 'Zoro', imageUrl: `${process.env.PUBLIC_URL}/images/zoro.png`, info: 'Sabreur à trois sabres.' },
      { id: 'e3', name: 'Nami', imageUrl: `${process.env.PUBLIC_URL}/images/nami.png`, info: 'Navigatrice de l\'équipage.' },
      { id: 'e4', name: 'Sanji', imageUrl: `${process.env.PUBLIC_URL}/images/sanji.png`, info: 'Cuisinier de l\'équipage.' },
      { id: 'e5', name: 'Chopper', imageUrl: `${process.env.PUBLIC_URL}/images/chopper.png`, info: 'Médecin de l\'équipage.' },
      { id: 'e6', name: 'Usopp', imageUrl: `${process.env.PUBLIC_URL}/images/usopp.png`, info: 'Tireur d\'élite de l\'équipage.' },
      { id: 'e7', name: 'Robin', imageUrl: `${process.env.PUBLIC_URL}/images/robin.png`, info: 'Archéologue de l\'équipage.' },
      { id: 'e8', name: 'Franky', imageUrl: `${process.env.PUBLIC_URL}/images/franky.png`, info: 'Charpentier de l\'équipage.' },
      { id: 'e9', name: 'Brook', imageUrl: `${process.env.PUBLIC_URL}/images/brook.png`, info: 'Musicien de l\'équipage.' },
      { id: 'e10', name: 'Jinbe', imageUrl: `${process.env.PUBLIC_URL}/images/jinbe.png`, info: 'Timonier de l\'équipage.' },
      { id: 'e11', name: 'Shanks', imageUrl: `${process.env.PUBLIC_URL}/images/shanks.png`, info: 'L\'un des Quatre Empereurs.' },
      { id: 'e12', name: 'Mihawk', imageUrl: `${process.env.PUBLIC_URL}/images/mihawk.png`, info: 'Le plus grand sabreur du monde.' },
    ],
  };
  
  export const getMockTemplateData = () => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(mockData);
      }, 500);
    });
  };