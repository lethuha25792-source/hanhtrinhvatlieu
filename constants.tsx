
import {
  RawMaterialIcon,
  ManufacturingIcon,
  TransportationIcon,
  ConsumerUseIcon,
  DisposalIcon,
  LandfillIcon,
  RecycleIcon,
} from './components/icons';
import type { MaterialLifecycle, QuizData } from './types';

export const MATERIAL_LIFECYCLES: MaterialLifecycle[] = [
  {
    id: 'plastic-bottle',
    name: 'Chai nhựa',
    objectExample: 'Một chai nước suối',
    primaryColor: 'text-blue-500',
    bgColor: 'bg-blue-50',
    stages: [
      {
        title: 'Khai thác nguyên liệu',
        description: 'Dầu mỏ được khai thác và tinh chế để tạo ra hạt nhựa PET (Polyethylene terephthalate).',
        icon: RawMaterialIcon,
        environmentalImpact: 'Tiêu thụ năng lượng, phát thải khí nhà kính.',
        colorClass: 'bg-blue-100',
      },
      {
        title: 'Sản xuất',
        description: 'Hạt nhựa PET được nấu chảy và đúc thành phôi, sau đó được thổi phồng thành hình dạng chai.',
        icon: ManufacturingIcon,
        environmentalImpact: 'Sử dụng nhiều nước và năng lượng.',
        colorClass: 'bg-blue-200',
      },
      {
        title: 'Vận chuyển',
        description: 'Các chai nhựa được vận chuyển đến các nhà máy đóng chai, sau đó đến nhà phân phối và cửa hàng.',
        icon: TransportationIcon,
        environmentalImpact: 'Phát thải từ phương tiện vận chuyển.',
        colorClass: 'bg-blue-300',
      },
      {
        title: 'Sử dụng',
        description: 'Người tiêu dùng mua và sử dụng sản phẩm đựng trong chai nhựa.',
        icon: ConsumerUseIcon,
        colorClass: 'bg-blue-400',
      },
      {
        title: 'Thải bỏ',
        description: 'Sau khi sử dụng, chai nhựa bị vứt đi.',
        icon: DisposalIcon,
        colorClass: 'bg-blue-500',
      },
    ],
    disposalOptions: {
      landfill: {
        title: 'Chôn lấp',
        description: 'Chai nhựa được chôn trong bãi rác, mất hàng trăm năm để phân hủy, giải phóng vi nhựa và hóa chất độc hại vào đất và nước.',
        icon: LandfillIcon,
        environmentalImpact: 'Ô nhiễm đất, nước, không khí.',
        colorClass: 'bg-gray-400',
      },
      recycle: {
        title: 'Tái chế',
        description: 'Chai nhựa được thu gom, làm sạch, nghiền thành mảnh nhỏ và tái chế thành sản phẩm mới như sợi polyester, chai lọ khác.',
        icon: RecycleIcon,
        environmentalImpact: 'Giảm rác thải, tiết kiệm năng lượng và tài nguyên.',
        colorClass: 'bg-green-300',
      },
    },
  },
  {
    id: 'aluminum-can',
    name: 'Lon nhôm',
    objectExample: 'Một lon nước ngọt',
    primaryColor: 'text-gray-600',
    bgColor: 'bg-gray-100',
    stages: [
      {
        title: 'Khai thác nguyên liệu',
        description: 'Quặng bauxite được khai thác từ lòng đất, đây là nguồn chính để sản xuất nhôm.',
        icon: RawMaterialIcon,
        environmentalImpact: 'Phá hủy môi trường sống, ô nhiễm nước.',
        colorClass: 'bg-gray-200',
      },
      {
        title: 'Sản xuất',
        description: 'Quặng bauxite được tinh chế thành alumina, sau đó điện phân để tạo ra nhôm. Nhôm được đúc thành lon.',
        icon: ManufacturingIcon,
        environmentalImpact: 'Cực kỳ tốn năng lượng.',
        colorClass: 'bg-gray-300',
      },
      {
        title: 'Vận chuyển',
        description: 'Lon nhôm được chuyển đến các nhà máy đồ uống, sau đó phân phối ra thị trường.',
        icon: TransportationIcon,
        environmentalImpact: 'Phát thải khí carbon.',
        colorClass: 'bg-gray-400',
      },
      {
        title: 'Sử dụng',
        description: 'Người tiêu dùng sử dụng đồ uống đóng lon.',
        icon: ConsumerUseIcon,
        colorClass: 'bg-gray-500',
      },
       {
        title: 'Thải bỏ',
        description: 'Sau khi sử dụng, lon nhôm bị vứt đi.',
        icon: DisposalIcon,
        colorClass: 'bg-gray-600',
      },
    ],
    disposalOptions: {
      landfill: {
        title: 'Chôn lấp',
        description: 'Lon nhôm không phân hủy sinh học. Mặc dù nó không giải phóng chất độc, nhưng nó chiếm không gian và lãng phí một nguồn tài nguyên có giá trị.',
        icon: LandfillIcon,
        environmentalImpact: 'Lãng phí tài nguyên.',
        colorClass: 'bg-gray-400',
      },
      recycle: {
        title: 'Tái chế',
        description: 'Nhôm có thể được tái chế vô hạn mà không làm giảm chất lượng. Tái chế lon nhôm tiết kiệm 95% năng lượng so với sản xuất từ nguyên liệu thô.',
        icon: RecycleIcon,
        environmentalImpact: 'Tiết kiệm năng lượng và tài nguyên rất lớn.',
        colorClass: 'bg-green-300',
      },
    },
  },
  {
    id: 'glass-jar',
    name: 'Lọ thuỷ tinh',
    objectExample: 'Một lọ mứt',
    primaryColor: 'text-teal-500',
    bgColor: 'bg-teal-50',
    stages: [
        { title: 'Khai thác nguyên liệu', description: 'Cát (Silic dioxide), sô đa và đá vôi được khai thác và trộn lẫn.', icon: RawMaterialIcon, environmentalImpact: 'Khai thác tài nguyên thiên nhiên.', colorClass: 'bg-teal-100' },
        { title: 'Sản xuất', description: 'Hỗn hợp được nấu chảy ở nhiệt độ rất cao và được đúc thành lọ.', icon: ManufacturingIcon, environmentalImpact: 'Tiêu thụ nhiều năng lượng để nung nóng.', colorClass: 'bg-teal-200' },
        { title: 'Vận chuyển', description: 'Lọ thủy tinh được vận chuyển đến các nhà máy thực phẩm để đóng gói sản phẩm.', icon: TransportationIcon, environmentalImpact: 'Phát thải khí carbon, thủy tinh nặng hơn nên tốn nhiều năng lượng hơn.', colorClass: 'bg-teal-300' },
        { title: 'Sử dụng', description: 'Người tiêu dùng sử dụng sản phẩm trong lọ thủy tinh.', icon: ConsumerUseIcon, colorClass: 'bg-teal-400' },
        { title: 'Thải bỏ', description: 'Sau khi sử dụng, lọ thủy tinh bị vứt đi.', icon: DisposalIcon, colorClass: 'bg-teal-500' },
    ],
    disposalOptions: {
        landfill: { title: 'Chôn lấp', description: 'Thủy tinh cực kỳ bền và gần như không phân hủy. Nó không độc hại nhưng chiếm diện tích bãi rác vĩnh viễn.', icon: LandfillIcon, environmentalImpact: 'Chiếm không gian, lãng phí tài nguyên.', colorClass: 'bg-gray-400' },
        recycle: { title: 'Tái chế', description: 'Thủy tinh có thể được tái chế 100% và vô hạn lần mà không mất đi chất lượng. Các mảnh vỡ được nấu chảy và tạo thành sản phẩm mới.', icon: RecycleIcon, environmentalImpact: 'Tiết kiệm năng lượng đáng kể, giảm khai thác tài nguyên.', colorClass: 'bg-green-300' },
    },
  },
  {
      id: 'rubber-tire',
      name: 'Lốp xe cao su',
      objectExample: 'Một chiếc lốp xe',
      primaryColor: 'text-gray-800',
      bgColor: 'bg-gray-200',
      stages: [
          { title: 'Khai thác nguyên liệu', description: 'Cao su tự nhiên được thu hoạch từ mủ cây cao su, hoặc cao su tổng hợp được sản xuất từ dầu mỏ.', icon: RawMaterialIcon, environmentalImpact: 'Phá rừng (cao su tự nhiên), tiêu thụ tài nguyên hóa thạch (tổng hợp).', colorClass: 'bg-gray-200' },
          { title: 'Sản xuất', description: 'Cao su được trộn với các hóa chất khác và qua quá trình lưu hóa (nung nóng với lưu huỳnh) để tăng độ bền và độ đàn hồi.', icon: ManufacturingIcon, environmentalImpact: 'Sử dụng hóa chất, tiêu thụ năng lượng.', colorClass: 'bg-gray-300' },
          { title: 'Vận chuyển', description: 'Lốp xe được vận chuyển đến các nhà sản xuất xe và các cửa hàng bán lẻ.', icon: TransportationIcon, environmentalImpact: 'Phát thải khí carbon.', colorClass: 'bg-gray-400' },
          { title: 'Sử dụng', description: 'Lốp xe được sử dụng cho các phương tiện giao thông, bị mài mòn theo thời gian.', icon: ConsumerUseIcon, environmentalImpact: 'Phát tán vi nhựa từ lốp xe ra môi trường.', colorClass: 'bg-gray-500' },
          { title: 'Thải bỏ', description: 'Lốp xe cũ bị thải bỏ, trở thành một loại rác thải cồng kềnh.', icon: DisposalIcon, colorClass: 'bg-gray-600' },
      ],
      disposalOptions: {
          landfill: { title: 'Chôn lấp', description: 'Lốp xe chiếm nhiều không gian, không phân hủy sinh học và có thể giữ nước, tạo điều kiện cho muỗi sinh sản.', icon: LandfillIcon, environmentalImpact: 'Nguy cơ cháy nổ, ô nhiễm, dịch bệnh.', colorClass: 'bg-gray-400' },
          recycle: { title: 'Tái chế', description: 'Lốp xe cũ có thể được tái chế thành nhiều sản phẩm như cao su vụn cho sân chơi, nhiên liệu đốt hoặc vật liệu làm đường.', icon: RecycleIcon, environmentalImpact: 'Giảm rác thải, tạo ra sản phẩm mới có giá trị.', colorClass: 'bg-green-300' },
      },
  },
  {
      id: 'cotton-shirt',
      name: 'Áo thun Cotton',
      objectExample: 'Một chiếc áo phông',
      primaryColor: 'text-indigo-500',
      bgColor: 'bg-indigo-50',
      stages: [
          { title: 'Trồng trọt', description: 'Cây bông được trồng, thường sử dụng nhiều nước và thuốc trừ sâu.', icon: RawMaterialIcon, environmentalImpact: 'Tiêu thụ lượng nước khổng lồ, ô nhiễm đất và nước.', colorClass: 'bg-indigo-100' },
          { title: 'Sản xuất sợi & dệt', description: 'Bông được thu hoạch, làm sạch, kéo thành sợi, sau đó dệt hoặc đan thành vải.', icon: ManufacturingIcon, environmentalImpact: 'Tiêu thụ năng lượng, bụi bông ảnh hưởng sức khỏe.', colorClass: 'bg-indigo-200' },
          { title: 'Nhuộm và hoàn thiện', description: 'Vải được nhuộm màu và xử lý bằng hóa chất để có được các đặc tính mong muốn.', icon: TransportationIcon, environmentalImpact: 'Ô nhiễm nước nghiêm trọng từ thuốc nhuộm và hóa chất.', colorClass: 'bg-indigo-300' },
          { title: 'Sử dụng', description: 'Người tiêu dùng mua và mặc quần áo.', icon: ConsumerUseIcon, environmentalImpact: 'Giặt giũ tiêu thụ nước và năng lượng.', colorClass: 'bg-indigo-400' },
          { title: 'Thải bỏ', description: 'Quần áo cũ bị vứt đi khi không còn sử dụng.', icon: DisposalIcon, colorClass: 'bg-indigo-500' },
      ],
      disposalOptions: {
          landfill: { title: 'Chôn lấp', description: 'Vải cotton có thể phân hủy sinh học, nhưng trong môi trường yếm khí của bãi rác, nó tạo ra khí Methane (CH₄), một loại khí nhà kính mạnh.', icon: LandfillIcon, environmentalImpact: 'Phát thải khí nhà kính.', colorClass: 'bg-gray-400' },
          recycle: { title: 'Tái chế / Tái sử dụng', description: 'Quần áo cũ có thể được quyên góp (tái sử dụng) hoặc tái chế thành sợi mới, giẻ lau, hoặc vật liệu cách nhiệt.', icon: RecycleIcon, environmentalImpact: 'Giảm rác thải, tiết kiệm tài nguyên (đặc biệt là nước).', colorClass: 'bg-green-300' },
      },
  },
];

export const QUIZ_DATA: QuizData = {
  'plastic-bottle': [
    {
      question: 'Chai nhựa làm từ PET mất khoảng bao lâu để phân hủy trong bãi chôn lấp?',
      options: ['10-20 năm', '50-100 năm', 'Hơn 450 năm', '5-10 năm'],
      correctAnswer: 'Hơn 450 năm',
      explanation: 'Chai nhựa làm từ PET (Polyethylene terephthalate) cực kỳ bền và mất ít nhất 450 năm để phân hủy, gây ra ô nhiễm vi nhựa lâu dài.'
    },
    {
      question: 'Nguyên liệu chính để sản xuất hầu hết các loại nhựa là gì?',
      options: ['Cát', 'Gỗ', 'Dầu mỏ', 'Kim loại'],
      correctAnswer: 'Dầu mỏ',
      explanation: 'Nhựa là một sản phẩm có nguồn gốc từ dầu mỏ, một nguồn tài nguyên hóa thạch không thể tái tạo.'
    },
    {
      question: 'Về tính chất vật lý, nhựa là một chất...',
      options: ['Dẫn điện tốt', 'Cách điện tốt', 'Dễ bị gỉ sét', 'Dẫn nhiệt tốt'],
      correctAnswer: 'Cách điện tốt',
      explanation: 'Nhựa không dẫn điện, đó là lý do tại sao nó thường được dùng để làm vỏ cho các thiết bị điện để đảm bảo an toàn.'
    },
    {
      question: 'Hành động nào sau đây giúp giảm thiểu tác động tiêu cực của rác thải nhựa hiệu quả nhất?',
      options: ['Đốt chai nhựa', 'Chôn lấp cẩn thận', 'Từ chối, giảm thiểu, tái sử dụng và tái chế', 'Vứt xuống biển'],
      correctAnswer: 'Từ chối, giảm thiểu, tái sử dụng và tái chế',
      explanation: 'Phương pháp 4R (Refuse, Reduce, Reuse, Recycle) là cách tiếp cận toàn diện và bền vững nhất để giải quyết vấn đề ô nhiễm nhựa.'
    },
     {
      question: 'Nhựa có bị ăn mòn bởi nước hoặc không khí không?',
      options: ['Có, rất nhanh', 'Có, nhưng rất chậm', 'Không, nhựa rất bền và không bị ăn mòn', 'Chỉ khi ở dưới nước'],
      correctAnswer: 'Không, nhựa rất bền và không bị ăn mòn',
      explanation: 'Một trong những lý do nhựa tồn tại lâu trong môi trường là vì nó có khả năng chống ăn mòn và không bị gỉ sét như kim loại.'
    }
  ],
  'aluminum-can': [
    {
      question: 'Tái chế một lon nhôm có thể tiết kiệm đủ năng lượng để làm gì?',
      options: ['Chạy TV trong 3 phút', 'Chạy TV trong 3 giờ', 'Sạc điện thoại trong 10 phút', 'Đun sôi 1 lít nước'],
      correctAnswer: 'Chạy TV trong 3 giờ',
      explanation: 'Tái chế nhôm cực kỳ hiệu quả. Năng lượng tiết kiệm được từ một lon có thể cung cấp năng lượng cho TV hoạt động trong 3 giờ.'
    },
    {
      question: 'Nhôm có thể được tái chế bao nhiêu lần?',
      options: ['Chỉ một lần', 'Khoảng 10 lần', 'Vô hạn lần', 'Không thể tái chế'],
      correctAnswer: 'Vô hạn lần',
      explanation: 'Nhôm là một trong số ít vật liệu có thể được tái chế vô hạn mà không làm giảm chất lượng, làm cho nó trở thành một vật liệu rất bền vững nếu được tái chế đúng cách.'
    },
    {
      question: 'Tại sao lon nhôm để ngoài không khí ẩm không bị hoen gỉ như sắt?',
      options: ['Vì nó được sơn một lớp chống gỉ', 'Vì nó có một lớp oxide (Al₂O₃) mỏng, bền vững tự hình thành để bảo vệ', 'Vì nhôm không phản ứng với Oxygen (O₂)', 'Vì nó là hợp kim'],
      correctAnswer: 'Vì nó có một lớp oxide (Al₂O₃) mỏng, bền vững tự hình thành để bảo vệ',
      explanation: 'Nhôm phản ứng rất nhanh với Oxygen (O₂) trong không khí để tạo ra một lớp nhôm oxide (Al₂O₃) cứng, trong suốt và không bong tróc, ngăn chặn quá trình oxy hóa tiếp diễn.'
    },
    {
      question: 'Nhôm là một chất dẫn nhiệt...',
      options: ['Rất tốt', 'Rất kém', 'Trung bình', 'Không dẫn nhiệt'],
      correctAnswer: 'Rất tốt',
      explanation: 'Nhôm dẫn nhiệt rất tốt, đó là lý do tại sao nó thường được sử dụng để làm xoong, nồi và các bộ phận tản nhiệt.'
    },
    {
      question: 'Nguyên liệu thô chính được khai thác để sản xuất nhôm là gì?',
      options: ['Quặng sắt', 'Than đá', 'Quặng bauxite', 'Đá vôi'],
      correctAnswer: 'Quặng bauxite',
      explanation: 'Bauxite là loại quặng đá trầm tích chứa hàm lượng nhôm cao, là nguồn cung cấp nhôm chính trên thế giới.'
    }
  ],
  'glass-jar': [
      { question: 'Thành phần hóa học chính của thủy tinh thông thường là gì?', options: ['Chì(II) oxide (PbO)', 'Silic dioxide (SiO₂)', 'Nhôm oxide (Al₂O₃)', 'Calci carbonat (CaCO₃)'], correctAnswer: 'Silic dioxide (SiO₂)', explanation: 'Thủy tinh chủ yếu được làm từ cát, có thành phần chính là Silic dioxide (SiO₂).' },
      { question: 'Tái chế thủy tinh giúp tiết kiệm năng lượng vì...', options: ['Nó nhẹ hơn cát', 'Nhiệt độ nóng chảy của thủy tinh tái chế thấp hơn so với nguyên liệu thô', 'Nó có màu đẹp hơn', 'Dễ vận chuyển hơn'], correctAnswer: 'Nhiệt độ nóng chảy của thủy tinh tái chế thấp hơn so với nguyên liệu thô', explanation: 'Nấu chảy thủy tinh vụn đòi hỏi ít năng lượng hơn đáng kể so với việc chuyển đổi cát thành thủy tinh lỏng từ đầu.' },
      { question: 'Thủy tinh là một chất dẫn nhiệt và dẫn điện như thế nào?', options: ['Dẫn nhiệt tốt, dẫn điện tốt', 'Dẫn nhiệt kém, cách điện tốt', 'Dẫn nhiệt tốt, cách điện tốt', 'Dẫn nhiệt kém, dẫn điện tốt'], correctAnswer: 'Dẫn nhiệt kém, cách điện tốt', explanation: 'Thủy tinh là một chất cách nhiệt và cách điện tốt, đó là lý do tại sao nó được sử dụng trong các sản phẩm như phích nước và vật liệu cách điện.' },
      { question: 'Thủy tinh có thể được tái chế bao nhiêu lần?', options: ['1 lần', '10 lần', '100 lần', 'Vô hạn lần'], correctAnswer: 'Vô hạn lần', explanation: 'Giống như nhôm, thủy tinh có thể được tái chế mãi mãi mà không làm giảm chất lượng.' },
      { question: 'Việc sử dụng thủy tinh tái chế giúp bảo vệ môi trường như thế nào?', options: ['Giảm ô nhiễm không khí và nước', 'Giảm lượng rác thải chôn lấp', 'Tiết kiệm năng lượng và tài nguyên thiên nhiên (cát)', 'Tất cả các đáp án trên'], correctAnswer: 'Tất cả các đáp án trên', explanation: 'Tái chế thủy tinh mang lại nhiều lợi ích, từ việc giảm khai thác tài nguyên đến tiết kiệm năng lượng và giảm thiểu ô nhiễm.' }
  ],
  'rubber-tire': [
      { question: 'Đặc tính quan trọng nhất của cao su là gì?', options: ['Độ cứng', 'Tính trong suốt', 'Tính đàn hồi', 'Tính dẫn điện'], correctAnswer: 'Tính đàn hồi', explanation: 'Tính đàn hồi, khả năng biến dạng khi có lực tác dụng và trở lại hình dạng ban đầu khi lực thôi tác dụng, là đặc tính nổi bật nhất của cao su.' },
      { question: 'Cao su dễ bị chất nào sau đây làm hỏng hoặc hòa tan?', options: ['Nước', 'Giấm', 'Xăng và dầu', 'Muối'], correctAnswer: 'Xăng và dầu', explanation: 'Cao su (đặc biệt là cao su tự nhiên) không bền trong xăng, dầu và các dung môi hữu cơ khác.' },
      { question: 'Quá trình "lưu hóa" cao su nhằm mục đích gì?', options: ['Làm cho cao su mềm hơn', 'Tăng cường độ bền, độ cứng và khả năng chịu nhiệt', 'Làm cho cao su có màu đen', 'Giúp cao su tan trong nước'], correctAnswer: 'Tăng cường độ bền, độ cứng và khả năng chịu nhiệt', explanation: 'Lưu hóa là một quá trình hóa học tạo ra các cầu nối giữa các chuỗi polymer của cao su, làm cho nó bền và ổn định hơn rất nhiều.' },
      { question: 'Về mặt an toàn điện, cao su được xem là một vật liệu...', options: ['Siêu dẫn điện', 'Dẫn điện tốt', 'Cách điện rất tốt', 'Bán dẫn'], correctAnswer: 'Cách điện rất tốt', explanation: 'Cao su không cho dòng điện đi qua, vì vậy nó được sử dụng rộng rãi để làm găng tay, ủng và thảm cách điện.' },
      { question: 'Tại sao việc vứt bỏ lốp xe cũ lại là một vấn đề môi trường lớn?', options: ['Chúng phân hủy quá nhanh', 'Chúng chiếm nhiều không gian và không phân hủy sinh học', 'Chúng thu hút các loài chim', 'Chúng có thể tự phát nổ'], correctAnswer: 'Chúng chiếm nhiều không gian và không phân hủy sinh học', explanation: 'Lốp xe rất cồng kềnh, bền và mất hàng trăm năm để phân hủy, gây ra các vấn đề lớn cho các bãi chôn lấp.' }
  ],
  'cotton-shirt': [
      { question: 'Lợi ích môi trường lớn nhất của việc tái chế vải cotton là gì?', options: ['Tiết kiệm điện', 'Giảm khí thải Methane (CH₄)', 'Tiết kiệm một lượng nước khổng lồ', 'Giảm việc sử dụng thuốc nhuộm'], correctAnswer: 'Tiết kiệm một lượng nước khổng lồ', explanation: 'Trồng cây bông là một trong những hoạt động nông nghiệp tốn nhiều nước nhất. Tái chế cotton giúp tiết kiệm hàng ngàn lít nước cho mỗi kg vải.' },
      { question: 'Vấn đề chính của "thời trang nhanh" (fast fashion) là gì?', options: ['Quần áo quá đắt', 'Tạo ra một lượng lớn rác thải dệt may do xu hướng thay đổi liên tục', 'Chất liệu không đa dạng', 'Mất nhiều thời gian để sản xuất'], correctAnswer: 'Tạo ra một lượng lớn rác thải dệt may do xu hướng thay đổi liên tục', explanation: '"Thời trang nhanh" khuyến khích tiêu dùng quá mức và thải bỏ quần áo nhanh chóng, dẫn đến các núi rác thải dệt may.' },
      { question: 'Khi giặt quần áo làm từ vải tổng hợp như Polyester, vấn đề môi trường nào sẽ xảy ra?', options: ['Phai màu thuốc nhuộm', 'Thải ra các hạt vi nhựa vào nguồn nước', 'Làm hỏng máy giặt', 'Tiêu thụ nhiều xà phòng hơn'], correctAnswer: 'Thải ra các hạt vi nhựa vào nguồn nước', explanation: 'Mỗi lần giặt, quần áo tổng hợp sẽ thải ra hàng ngàn sợi vi nhựa nhỏ li ti, trôi ra sông và đại dương, gây hại cho sinh vật biển.' },
      { question: 'Vải cotton tự nhiên khi bị chôn lấp sẽ...', options: ['Tồn tại vĩnh viễn', 'Phân hủy sinh học tương đối nhanh', 'Hóa thành nhựa', 'Tạo ra kim loại nặng'], correctAnswer: 'Phân hủy sinh học tương đối nhanh', explanation: 'Là một vật liệu tự nhiên, cotton có thể bị vi sinh vật phân hủy, không giống như các loại vải tổng hợp làm từ dầu mỏ.' },
      { question: 'Để sử dụng quần áo một cách bền vững, bạn nên làm gì?', options: ['Mua thật nhiều khi có giảm giá', 'Mặc một lần rồi bỏ', 'Ưu tiên sửa chữa, tái sử dụng (quyên góp) và mua đồ cũ', 'Chỉ giặt khô'], correctAnswer: 'Ưu tiên sửa chữa, tái sử dụng (quyên góp) và mua đồ cũ', explanation: 'Kéo dài vòng đời của quần áo thông qua việc sửa chữa, cho đi và mua đồ đã qua sử dụng là những cách hiệu quả để giảm tác động đến môi trường.' }
  ]
};
