import { useState, useEffect, useRef, useContext } from 'react'
import { theme } from '../theme'
import { ThemeProvider } from '@mui/material'
import { AsyncPaginate } from 'react-select-async-paginate'
import BASE_URL from '../../login/api/baseUrl'
import DialogTitle from '@mui/material/DialogTitle'
import Stack from '@mui/material/Stack'
import CustomButton from '../assets/Button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSquarePlus } from '@fortawesome/free-solid-svg-icons'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import * as React from 'react'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import List from '@mui/material/List'
import Divider from '@mui/material/Divider'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import Typography from '@mui/material/Typography'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import '../assets/css/style.css'
import DatePicker from 'react-multi-date-picker'
import persian from 'react-date-object/calendars/persian'
import persian_fa from 'react-date-object/locales/persian_fa'
import moment from 'jalali-moment'
import { digitsFaToEn } from '@persian-tools/persian-tools'
import { faPen } from '@fortawesome/free-solid-svg-icons'
import { faTrashCan } from '@fortawesome/free-solid-svg-icons'
import Tooltip from '@mui/material/Tooltip'
import '../assets/css/toast.css'
import { Toast } from 'primereact/toast'
import 'primereact/resources/themes/saga-green/theme.css'
import 'primereact/resources/primereact.min.css'
import 'primeicons/primeicons.css'
import Backdrop from '@mui/material/Backdrop'
import CircularProgress from '@mui/material/CircularProgress'
import { useHistory } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import { TabsContext } from '../../../context/TabsContext'
import Pagination from '@mui/material/Pagination'
import secureLocalStorage from 'react-secure-storage'

const CI = sessionStorage.getItem('companyId')
const UN = sessionStorage.getItem('userNamePWA')

// const Transition = React.forwardRef(function Transition (props, ref) {
//   return <Slide direction='up' ref={ref} {...props} />
// })

const DetailsListOfCourses = () => {
  const [loading, setLoading] = useState()
  const [text, setText] = useState('')
  const [textTrain, setTextTrain] = useState('')
  const [textCerti, setTextCerti] = useState('')
  const [textMethod, setTextMethod] = useState('')
  const [textGoal, setTextGoal] = useState('')
  const [textPerson, setTextPerson] = useState('')
  const [textTeach, setTextTeach] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const [openAlert, setOpenAlert] = useState(false)
  const [cardItem, setCardItem] = useState({})
  const [isNew, setIsNew] = useState(true)
  const [selectedOptions, setSelectedOptions] = useState({
    IsInOfficeTime: false,
    NeedEvaluate: false,
    NeedCertificate: false
  })
  const [trainingCode, setTrainingCode] = useState({})
  const [filterdTrainingCode, setFilterdTrainingCode] = useState([])
  const [beginDate, setBeginDate] = useState('')
  const [finalBeginDate, setFinalBeginDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [finalEndDate, setFinalEndDate] = useState('')
  const [holdingLocation, setHoldingLocation] = useState('')
  const [numberOfPeopleInCourse, setNumberOfPeopleInCourse] = useState()
  const [costPerPerson, setCostPerPerson] = useState(0)
  const [cost, setCost] = useState(0)
  const [organizerType, setOrganizerType] = useState()
  const [getOrgType, setGetOrgType] = useState()
  const [finalCertificateValidityDate, setFinalCertificateValidityDate] =
    useState('')
  const [certificateValidityDate, setCertificateValidityDate] = useState('')
  const [certificateType, setCertificateType] = useState({})
  const [certificateStatus, setCertificateStatus] = useState()
  const [getCertifiStatus, setGetCertifiStatus] = useState()
  // const [certificateStatusOut, setCertificateStatusOut] = useState();
  const [getFapenCertifiStatus, setGetFapenCertifiStatus] = useState({})
  const [examDate, setExamDate] = useState('')
  const [finalExamDate, setFinalExamDate] = useState('')
  const [responsibleUserName, setResponsibleUserName] = useState({
    value: '',
    label: ''
  })
  const [responsiblePositionCode, setResponsiblePositionCode] = useState({
    value: '',
    label: ''
  })
  const [trainingGoalCode, setTrainingGoalCode] = useState({})
  const [methodTypeCode, setMethodTypeCode] = useState({})
  const [courseHours, setCourseHours] = useState(0)
  const [isDataLoading, setIsDataLoading] = useState(false)
  const [isDataLoadingTea, setIsDataLoadingTea] = useState(false)
  const [score, setScore] = useState(0)
  const [hourInClass, setHourInClass] = useState(0)
  const [certificateIssuanceDate, setCertificateIssuanceDate] = useState('')
  const [finalCertificateIssuanceDate, setFinalCertificateIssuanceDate] =
    useState('')
  const [certificateNumber, setCertificateNumber] = useState('')
  // const [skillCertificateIssuanceDate, setSkillCertificateIssuanceDate] =useState("");
  const [
    finalSkillCertificateIssuanceDate,
    setFinalSkillCertificateIssuanceDate
  ] = useState('')
  const [skillCertificateNumber, setSkillCertificateNumber] = useState()
  const [textareaTeachers, setTextareaTeachers] = useState('')
  const [cards, setCards] = useState([])
  const [teachersData, setTeachersData] = useState({})
  const [filterTeachersData, setFilterTeachersData] = useState({})
  const [personsData, setPersonsData] = useState({})
  const [filterPersonsData, setFilterPersonsData] = useState({})
  const [minimumScore, setMinimumScore] = useState(0)
  const [minimumAttendanceHours, setMinimumAttendanceHours] = useState(0)
  const [mainAttendanceHours, setMainAttendanceHours] = useState(0)

  const [personnelList, setPersonnelList] = useState([])
  const [personnelListChange, setPersonnelListChange] = useState([])
  const [teachersList, setTeachersList] = useState([])
  const [editingIndex, setEditingIndex] = useState(null)
  const [editingteacherIndex, setEditingteacherIndex] = useState(null)
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false)
  const [mainPersonnelList, setMainPersonnelList] = useState([])
  const [mainTeachersList, setMainTeachersList] = useState([])
  const [pwaIDindx, setPwaIDindx] = useState()
  const [pwaIDTeaindx, setPwaIDTeaindx] = useState()
  const [readOnlyTime, setReadOnlyTime] = useState(false)
  const [unchangeable, setUnchangeable] = useState(false)
  const [mainUnchangeable, setMainUnchangeable] = useState(false)
  const [displayFinished, setDisplayFinished] = useState(false)
  const [confirmDialogOpenfinish, setConfirmDialogOpenfinish] = useState(false)
  const [readOnlyScoreHour, setReadOnlyScoreHour] = useState(false)
  const [isINCourses, setIsINCourses] = useState(false)
  const [sendCost, setSendCost] = useState(0)
  const [sendCostPerPerson, setSendCostPerPerson] = useState('0')
  const [lastUsedNumOfCertificate, setLastUsedNumOfCertificate] = useState(0)
  // const [lastAutoCertifySkill, setLastAutoCertifySkill] = useState(0);
  // const [ediatable, setEdiatable] = useState(true);
  // const [certifySkillAlphaChar, setCertifySkillAlphaChar] = useState();
  const [prenumberOfCertificate, setPrenumberOfCertificate] = useState()
  const [selectedCompanies, setSelectedCompanies] = useState([])
  const [editNamePerson, setEditNamePerson] = useState(false)
  const [editNameTea, setEditNameTea] = useState(false)
  const [changeCompenyOK, setChangeCompenyOK] = useState(false)
  const [PageNum, setPageNum] = useState(1)
  const [PageSize, setPageSize] = useState(10)
  const [ToltalPage, setToltalPage] = useState(1)
  const [isMenuOpenPerson, setIsMenuOpenPerson] = useState(false)
  const [isMenuOpenTeacher, setIsMenuOpenTeacher] = useState(false)
  const [openDialogPrerequisites, setOpenDialogPrerequisites] = useState(false)
  const [openDialogTeachers, setOpenDialogTeachers] = useState(false)
  const [openINRow, setOpenINRow] = useState(false)
  const [openINRowTe, setOpenINRowTe] = useState(false)
  const controller = useRef(null)
  let trainingCodeAbortController = useRef(null)
  let certificateTypeAbortController = useRef(null)
  let goalTypeAbortController = useRef(null)
  let methodTypeAbortController = useRef(null)
  let personnelAbortController = useRef(null)
  let teacherAbortController = useRef(null)
  const history = useHistory()
  const location = useLocation()
  const { tabs = [], setTabs = () => {} } = useContext(TabsContext) || {}
  const [editIndexFapen, setEditIndexFapen] = useState(false)
  const [editIndexFapenTe, setEditIndexFapenTe] = useState(false)
  const PersonelCodeLogin = secureLocalStorage.getItem('PersonnelCode')

  const companies = [
    { id: 1, name: 'آریا ترانسفو شرق' },
    { id: 2, name: 'آریا ترانسفو قدرت' },
    { id: 3, name: 'خدمات پس از فروش آریا ترانسفو' },
    { id: 4, name: 'ترانسفورماتور کوره آریا' },
    { id: 5, name: 'بازرگانی آریا ترانسفو' },
    { id: 6, name: 'خدماتی بازرگانی تجارت همیار ایرانیان' },
    { id: 7, name: 'فناوری اطلاعات آریا ترانسفو' }
  ]

  //show Toast
  /**
   * برای نمایش پیعام از این تابع استفاده میشود
   *@param {severityValue, summaryValue, detailValue}
   * severityValue: نوع پیغام
   * summaryValue: متن پیغام
   * detailValue : متن دقیقتر  جزئیات
   */
  const myToast01 = useRef(null)

  const showToast = async (severityValue, summaryValue, detailValue) => {
    myToast01.current.show({
      severity: severityValue,
      summary: summaryValue,
      detail: detailValue,
      life: 2500
    })
  }
  /**
   * برای گرفتن id از تب اصلی به تب جزئیات با استفاده از آدرس url
   *اگر id باشد متد ادیت را فراخوانی میکند که این برای بازیابی اطلاعات ذخیره شده است
   */
  const query = new URLSearchParams(location.search)
  const id = query.get('idLiCo')
  const masterID = id

  useEffect(() => {
    // masterID = id
    handleOpenEditDialog(id)
  }, [id])

  //delete after changing trainingCode
  const resetTrainingForm = () => {
    setCertificateType({})
    setTrainingGoalCode({})
    setMethodTypeCode({})
    setPersonsData({})
  }

  async function getCoursesAll (text, PageNum, PageSize) {
    if (controller.current) {
      controller.current.abort() // لغو درخواست قبلی
    }

    controller.current = new AbortController()
    // `${BASE_URL}/GetPWA_Training_WorkShopMasterList?searchName=${text}&pageNumber=${PageNum}&pageSize=${PageSize}`,
    setLoading(true)
    fetch(
      `${BASE_URL}/GetPWA_Training_WorkShopMasterListTakePersonnelCode?personnelCode=${PersonelCodeLogin}&searchName=${text}&pageNumber=${PageNum}&pageSize=${PageSize}`,
      {
        signal: controller.current.signal
      }
    )
      .then(response => {
        if (!response.ok) {
          showToast('info', 'نتیجه‌ای یافت نشد.')
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        return response.json()
      })
      .then(data => {
        if (Array.isArray(data) && data.length === 0) {
          setCards([])
          setToltalPage(1)
          showToast('info', 'نتیجه‌ای یافت نشد.')
        } else {
          setCards(data)
          setToltalPage(data[0].totalPages)
        }
        setLoading(false)
      })
      .catch(error => {
        if (error.name === 'AbortError') return // اگر درخواست لغو شده بود، هیچی نکن
        setLoading(false)
        showToast(
          'error',
          'متاسفانه مشکلی پیش آمده است، لطفا با پشتیبانی تماس بگیرید.'
        )
      })
  }

  //show , for money
  const handleBlur = async () => {
    setCost(Number(cost).toLocaleString('fa-IR'))
  }
  const handleBlur01 = async () => {
    setCostPerPerson(Number(costPerPerson).toLocaleString('fa-IR'))
  }
  //select all item
  const handleFocus = e => {
    e.target.select() // انتخاب تمام متن داخل input
  }
  //تبدیل تاریخ میلادی به شمسی
  const convertGregorianToJalaaliDateOnly = gregorianDateString => {
    return moment(gregorianDateString).locale('fa').format('jYYYY/jMM/jDD') // فقط تاریخ شمسی بدون زمان
  }
  const convertGregorianToJalaaliDateOnlyShowHead = gregorianDateString => {
    return moment(gregorianDateString).locale('fa').format('jYYYY/jMM/jDD') // فقط تاریخ شمسی
  }

  //انتخاب شزکت
  /**
   * انتخاب کمپانی
   * روند به این صورت است که اگر کمکپانی برای بار اول انتخاب شود مقدار i
   * اگر حذف شود مفدار d
   * و اگر از سمت سرور بیاد حالت u دارد.
   * در نهایت به ترتیب که بک خواسته است به سمت سرور فرستاده میشود
   *
   * SelectedCompanies: ارایه انتخاب کمپانی ها
   * CompanyStatus : ارایه کمپانی ها به همراه وضعیت آن
   *
   */
  const [iDCheckBox, setIDCheckBox] = useState()
  const handleCheckboxChangeD = event => {
    const id = parseInt(event.target.value)
    if ((personnelList.length > 0 || teachersList.length > 0) && id) {
      setIDCheckBox(id)
      setConfirmDialogOpen(true)
      return
    } else {
      changeCheckbox(id)
    }
    // setTeacherName({});
  }
  const changeCheckbox = async id => {
    setTrainingCode({})
    setTeachersData({})
    resetTrainingForm()
    setSelectedCompanies(prev => {
      if (prev.includes(id)) {
        // اگر قبلا بود حذفش کن
        return prev.filter(companyId => companyId !== id)
      } else {
        // اگر نبود اضافه کن
        return [...prev, id]
      }
    })
  }

  const loadTrainigCodeData = async (
    inputValue,
    loadedOptions,
    { page = 0 }
  ) => {
    const pageSize = 10 // یا هر عددی مناسب هست

    const url = `${BASE_URL}/GetPWA_Training_TrainingLoockUp`

    const postData = {
      searchName: inputValue,
      pageNumber: page + 1,
      Companies: selectedCompanies,
      pageSize: pageSize
    }

    // لغو درخواست قبلی (در صورت وجود)
    if (trainingCodeAbortController.current) {
      trainingCodeAbortController.current.abort()
    }

    // ایجاد کنترلر جدید
    trainingCodeAbortController.current = new AbortController()
    const { signal } = trainingCodeAbortController.current

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(postData),
        signal
      })

      if (!response.ok) throw new Error('Network response was not ok')

      const data = await response.json()

      const options = data.map(item => ({
        value: item.PwaTrainingId,
        label: item.Title
      }))

      // چون تعداد کل داده رو نداریم، فرض می‌کنیم اگر تعداد داده کمتر از pageSize بود یعنی دیگه داده‌ای نیست
      const hasMore = data.length === pageSize

      return {
        options,
        hasMore,
        additional: {
          page: page + 1
        }
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        return {
          options: [],
          hasMore: false,
          additional: {
            page
          }
        }
      }
      // console.error("Failed to load teacher data:", error);
      return {
        options: [],
        hasMore: false,
        additional: {
          page
        }
      }
    }
  }

  //begin Time input
  const changeHandlerBeginDate = event => {
    const date = event.format()
    setBeginDate(date)
    setFinalBeginDate(
      moment
        .from(digitsFaToEn(date), 'fa', 'YYYY/MM/DD')
        .locale('en')
        .format('YYYY-MM-DD')
    )
  }

  //end Time input
  const changeHandleEndDate = event => {
    const date = event.format()
    setEndDate(date)
    setFinalEndDate(
      moment
        .from(digitsFaToEn(date), 'fa', 'YYYY/MM/DD')
        .locale('en')
        .format('YYYY-MM-DD')
    )
  }

  //exam date input
  const changeHandlerExamDate = event => {
    if (!event) {
      setExamDate('')
      setFinalExamDate('')
      return
    }
    const date = event.format()
    setExamDate(date)
    setFinalExamDate(
      moment
        .from(digitsFaToEn(date), 'fa', 'YYYY/MM/DD')
        .locale('en')
        .format('YYYY-MM-DD')
    )
  }
  //Certificate Validity Date input
  const changeHandlerCertificateValidityDate = event => {
    if (!event) {
      setCertificateValidityDate('')
      // setFinalCertificateValidityDate('')
      return
    }
    const date = event.format()
    setCertificateValidityDate(date)
    setFinalCertificateValidityDate(
      moment
        .from(digitsFaToEn(date), 'fa', 'YYYY/MM/DD')
        .locale('en')
        .format('YYYY-MM-DD')
    )
  }

  //Certificate issuance date input
  const changeHandlercertificateIssuanceDate = event => {
    if (!event) {
      setCertificateIssuanceDate('')
      setFinalCertificateIssuanceDate('')
      return
    }
    const date = event.format()
    setCertificateIssuanceDate(date)
    setFinalCertificateIssuanceDate(
      moment
        .from(digitsFaToEn(date), 'fa', 'YYYY/MM/DD')
        .locale('en')
        .format('YYYY-MM-DD')
    )
  }

  //Organizer Type input
  const orgType = [
    { value: 'IO', label: 'درون سازمانی' },
    { value: 'EO', label: 'برون سازمانی' }
  ]

  // تابع loadOptions که گزینه‌های ثابت رو برمی‌گردونه
  const loadORGOptions = async searchQuery => {
    // اگر میخواید جستجو کنید، اینجا فیلتر کنید، در غیر اینصورت همه گزینه‌ها رو برگردونید
    if (!searchQuery) return { options: orgType }
    const filtered = orgType.filter(item => item.label.includes(searchQuery))
    return { options: filtered }
  }

  useEffect(() => {
    if (getOrgType) {
      // وقتی levelEdu مقدار داره، گزینه مربوط به اون رو پیدا و ست کن
      const found = orgType.find(
        item => item.value.toLowerCase() === getOrgType.toLowerCase()
      )
      if (found) {
        setOrganizerType(found)
      } else {
        setOrganizerType(null)
      }
    } else {
      const defaultORG = orgType.find(item => item.value === 'IO')
      setOrganizerType(defaultORG)
    }
  }, [getOrgType, isNew])
  // useEffect(() => {
  //   const defaultORG = orgType.find(item => item.value === 'IO')
  //   setOrganizerType(defaultORG)
  // }, [])

  //Certificate Type input
  const loadCertificateType = async (
    inputValue,
    loadedOptions,
    { page = 0 }
  ) => {
    const pageSize = 10 // یا هر عددی مناسب هست

    const url = `${BASE_URL}/GetPWA_Training_CertificateTypeLoockUp`

    const postData = {
      searchName: inputValue,
      pageNumber: page + 1,
      Companies: selectedCompanies,
      pageSize: pageSize
    }
    // اگر قبلاً یک کنترلر وجود داشته، درخواست قبلی رو لغو کن
    if (certificateTypeAbortController.current) {
      certificateTypeAbortController.current.abort()
    }

    // کنترلر جدید بساز و نگه دار
    certificateTypeAbortController.current = new AbortController()
    const { signal } = certificateTypeAbortController.current

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(postData),
        signal
      })

      if (!response.ok) throw new Error('Network response was not ok')

      const data = await response.json()

      const options = data.map(item => ({
        value: item.PwaCertificateTypeId,
        label: item.Description,
        companies: item.Companies,
        note: item.Note
      }))

      // چون تعداد کل داده رو نداریم، فرض می‌کنیم اگر تعداد داده کمتر از pageSize بود یعنی دیگه داده‌ای نیست
      const hasMore = data.length === pageSize

      return {
        options,
        hasMore,
        additional: {
          page: page + 1
        }
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        return {
          options: [],
          hasMore: false,
          additional: {
            page
          }
        }
      }
      // console.error("Failed to load teacher data:", error);
      return {
        options: [],
        hasMore: false,
        additional: {
          page
        }
      }
    }
  }

  //Certificate Status input
  const certifiStatus = [
    { value: 'I', label: 'صادر شده' },
    { value: 'NI', label: 'در انتظار صدور' },
    { value: 'NC', label: 'بدون گواهینامه' }
    // { value: 'R', label: 'دریافت شده' }
  ]
  // const certifiStatusOut = [
  //   { value: "R", label: "دریافت شده" },
  //   { value: "NR", label: "دریافت نشده" },
  //   { value: "NC", label: "بدون گواهینامه" },
  // ];
  // تابع loadOptions که گزینه‌های ثابت رو برمی‌گردونه
  const loadCertiStatusOptions = async searchQuery => {
    // اگر میخواید جستجو کنید، اینجا فیلتر کنید، در غیر اینصورت همه گزینه‌ها رو برگردونید
    if (!searchQuery) return { options: certifiStatus }
    const filtered = certifiStatus.filter(item =>
      item.label.includes(searchQuery)
    )
    return { options: filtered }
  }

  // const loadCertiStatusOutOptions = async (searchQuery) => {
  //   // اگر میخواید جستجو کنید، اینجا فیلتر کنید، در غیر اینصورت همه گزینه‌ها رو برگردونید
  //   if (!searchQuery) return { options: certifiStatusOut };
  //   const filtered = certifiStatusOut.filter((item) =>
  //     item.label.includes(searchQuery)
  //   );
  //   return { options: filtered };
  // };

  useEffect(() => {
    if (getCertifiStatus) {
      // وقتی levelEdu مقدار داره، گزینه مربوط به اون رو پیدا و ست کن
      const found = certifiStatus.find(
        item => item.value.toLowerCase() === certifiStatus.toLowerCase()
      )
      if (found) {
        setCertificateStatus(found)
      } else {
        setCertificateStatus(null)
      }
    } else {
      const defaultORG = certifiStatus.find(item => item.value === 'NC')
      setCertificateStatus(defaultORG)
      // const defaultOutORG = certifiStatusOut.find((item) => item.value === "R");
      // setCertificateStatusOut(defaultOutORG);
    }
  }, [getCertifiStatus, isNew, organizerType])
  //خالی کردن ورودی های تاریخ گواهینامه مهارت و شماره مهارت
  useEffect(() => {
    if (organizerType?.value === 'IO') {
      setCertificateIssuanceDate('')
      setFinalCertificateIssuanceDate('')
      setCertificateNumber('')
    }
  }, [organizerType])
  useEffect(() => {
    if (
      selectedOptions.NeedCertificate === false &&
      getFapenCertifiStatus.value !== 'I'
    ) {
      const defaultORG = certifiStatus.find(item => item.value === 'NC')
      setCertificateStatus(defaultORG)
    } else if (
      selectedOptions.NeedCertificate === true &&
      getFapenCertifiStatus.value !== 'I'
    ) {
      const defaultORG = certifiStatus.find(item => item.value === 'NI')
      setCertificateStatus(defaultORG)
    } else if (getFapenCertifiStatus?.value === 'I') {
      setCertificateStatus(getFapenCertifiStatus)
    }
  }, [selectedOptions, organizerType, getFapenCertifiStatus])

  //load loadResponsibleUserName & Responsible Position Code input
  const getResponsibleUserName = async () => {
    try {
      const response = await fetch(
        `${BASE_URL}/GetBusinessUnitByUserAuthInfo?companyId=${CI}&userName=${UN}`
      )
      const data = await response.json()
      // تبدیل به ساختار مناسب برای گزینه‌ها
      setResponsibleUserName({
        label: data.EmployeeName,
        value: UN
      })
      setResponsiblePositionCode({
        value: data.PositionCode,
        label: data.PositionNote
      })
      //setFilterdResponsibleUserName(formattedData);
    } catch (error) {
      showToast(
        'error',
        'متاسفانه مشکلی پیش آمده است، لطفا با پشتیبانی تماس بگیرید.'
      )
    }
  }
  useEffect(() => {
    getResponsibleUserName()
  }, [])
  //get goal lookup
  const loadTrainingGoalCode = async (
    inputValue,
    loadedOptions,
    { page = 0 }
  ) => {
    const pageSize = 10 // یا هر عددی مناسب هست

    const url = `${BASE_URL}/GetPWA_Training_GoalTypeLoockUp`

    const postData = {
      searchName: inputValue,
      pageNumber: page + 1,
      Companies: selectedCompanies,
      pageSize: pageSize
    }
    // اگر قبلاً یک کنترلر وجود داشته، درخواست قبلی رو لغو کن
    if (goalTypeAbortController.current) {
      goalTypeAbortController.current.abort()
    }

    // کنترلر جدید بساز و نگه دار
    goalTypeAbortController.current = new AbortController()
    const { signal } = goalTypeAbortController.current
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(postData),
        signal
      })

      if (!response.ok) throw new Error('Network response was not ok')

      const data = await response.json()

      const options = data.map(item => ({
        value: item.PwaGoalTypeId,
        label: item.TrainingGoalName,
        companies: item.Companies,
        note: item.TrainingGoalDescription
      }))

      // چون تعداد کل داده رو نداریم، فرض می‌کنیم اگر تعداد داده کمتر از pageSize بود یعنی دیگه داده‌ای نیست
      const hasMore = data.length === pageSize

      return {
        options,
        hasMore,
        additional: {
          page: page + 1
        }
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        return {
          options: [],
          hasMore: false,
          additional: {
            page
          }
        }
      }
      // console.error("Failed to load teacher data:", error);
      return {
        options: [],
        hasMore: false,
        additional: {
          page
        }
      }
    }
  }

  //get Method lookup
  const loadTrainingMethodCode = async (
    inputValue,
    loadedOptions,
    { page = 0 }
  ) => {
    const pageSize = 10 // یا هر عددی مناسب هست

    const url = `${BASE_URL}/GetPWA_Training_MethodTypeLoockUp`

    const postData = {
      searchName: inputValue,
      pageNumber: page + 1,
      Companies: selectedCompanies,
      pageSize: pageSize
    }
    if (methodTypeAbortController.current) {
      methodTypeAbortController.current.abort()
    }

    methodTypeAbortController.current = new AbortController()
    const { signal } = methodTypeAbortController.current
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(postData),
        signal
      })

      if (!response.ok) throw new Error('Network response was not ok')

      const data = await response.json()

      const options = data.map(item => ({
        value: item.PwaMethodTypeId,
        label: item.TrainingMethodName,
        companies: item.Companies,
        note: item.TrainingMethodDescription
      }))

      const hasMore = data.length === pageSize

      return {
        options,
        hasMore,
        additional: {
          page: page + 1
        }
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        return {
          options: [],
          hasMore: false,
          additional: {
            page
          }
        }
      }
      // console.error("Failed to load teacher data:", error);
      return {
        options: [],
        hasMore: false,
        additional: {
          page
        }
      }
    }
  }

  //checkbox input
  const options = [
    { label: 'برگزاری در ساعات اداری', value: 'IsInOfficeTime' },
    { label: 'نیاز به نظرسنجی', value: 'NeedEvaluate' },
    { label: 'نیاز به گواهینامه', value: 'NeedCertificate' }
  ]

  const handleCheckboxChangeIn = key => {
    setSelectedOptions(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }
  //add personel

  const handleOpenDialogPrerequisites = async () => {
    if (selectedCompanies.length === 0) {
      showToast('warn', 'لطفا شرکت را انتخاب نمایید.')
      return
    }
    setPersonsData({})
    setScore(0)
    setHourInClass(0)
    setCertificateNumber('')
    setCertificateIssuanceDate('')
    // setSkillCertificateIssuanceDate("");
    setSkillCertificateNumber()
    setOpenDialogPrerequisites(true)
    setOpenINRow(true)
    setEditIndexFapen(false)
    setEditNamePerson(false)
  }
  const handleOpenDialogTeachers = async () => {
    if (selectedCompanies.length === 0) {
      showToast('warn', 'لطفا شرکت را انتخاب نمایید.')
      return
    }
    setTextareaTeachers('')
    setTeachersData({})
    setOpenDialogTeachers(true)
    setOpenINRowTe(true)
    setEditIndexFapenTe(false)
    setEditNameTea(false)
  }

  //close dialog
  const handleCloseDialogPrerequisites = () => {
    setEditNamePerson(false)
    setPwaIDindx()
    setEditingIndex(null)
    setOpenDialogPrerequisites(false)
    setCertificateIssuanceDate('')
    setFinalCertificateIssuanceDate('')
    setEditIndexFapen(false)
    setOpenINRow(false)
  }
  const handleCloseDialogTeachers = () => {
    setEditNameTea(false)
    setEditingteacherIndex(null)
    setPwaIDTeaindx()
    setOpenDialogTeachers(false)
    setEditIndexFapenTe(false)
    setOpenINRowTe(false)
  }

  //persons Code get method
  const loadTrainingPersonCode = async (
    inputValue,
    loadedOptions,
    { page = 0 }
  ) => {
    const pageSize = 10 // یا هر عددی مناسب هست

    const url = `${BASE_URL}/GetEmployeeFilterWithCompaniesLookupForSearch`

    const postData = {
      searchName: inputValue,
      pageNumber: page + 1,
      Companies: selectedCompanies,
      pageSize: pageSize
    }

    // اگر قبلاً یک کنترلر وجود داشته، درخواست قبلی رو لغو کن
    if (personnelAbortController.current) {
      personnelAbortController.current.abort()
    }

    // کنترلر جدید بساز و نگه دار
    personnelAbortController.current = new AbortController()
    const { signal } = personnelAbortController.current
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(postData),
        signal
      })

      if (!response.ok) throw new Error('Network response was not ok')

      const data = await response.json()

      const options = data.map(item => ({
        value: item.PersonnelCode,
        label: item.PersonnelName,
        companyId: item.CompanyID
      }))

      // چون تعداد کل داده رو نداریم، فرض می‌کنیم اگر تعداد داده کمتر از pageSize بود یعنی دیگه داده‌ای نیست
      const hasMore = data.length === pageSize

      return {
        options,
        hasMore,
        additional: {
          page: page + 1
        }
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        return {
          options: [],
          hasMore: false,
          additional: {
            page
          }
        }
      }
      // console.error("Failed to load teacher data:", error);
      return {
        options: [],
        hasMore: false,
        additional: {
          page
        }
      }
    }
  }

  //teachers Code get method
  const loadTrainingTeachersCode = async (
    inputValue,
    loadedOptions,
    { page = 0 }
  ) => {
    const pageSize = 10 // یا هر عددی مناسب هست

    const url = `${BASE_URL}/GetTrainerFilterWithCompaniesLoockUp`

    const postData = {
      searchName: inputValue,
      pageNumber: page + 1,
      Companies: selectedCompanies,
      pageSize: pageSize
    }
    if (teacherAbortController.current) {
      teacherAbortController.current.abort()
    }

    teacherAbortController.current = new AbortController()
    const { signal } = teacherAbortController.current

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(postData),
        signal
      })

      if (!response.ok) throw new Error('Network response was not ok')

      const data = await response.json()

      const options = data.map(item => ({
        value: item.PwaTrainerId,
        label: item.TrainerName,
        TrainerPersonnelCode: item.TrainerPersonnelCode
      }))

      const hasMore = data.length === pageSize

      return {
        options,
        hasMore,
        additional: {
          page: page + 1
        }
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        return {
          options: [],
          hasMore: false,
          additional: {
            page
          }
        }
      }
      // console.error("Failed to load teacher data:", error);
      return {
        options: [],
        hasMore: false,
        additional: {
          page
        }
      }
    }
  }
  useEffect(() => {
    if (selectedCompanies?.length > 0) {
      // getTrainingCodeLookup()
      // getCertificateType(selectedCompanies)
      // getGoalType(selectedCompanies)
      // getMethodType(selectedCompanies)
      // getTrainerCodeLookupPerson(selectedCompanies)
      // getTrainerCodeLookupTeachers(selectedCompanies)
    } else if (selectedCompanies?.length === 0) {
      setFilterdTrainingCode([])
    }
  }, [selectedCompanies])

  /** با زدن دکمه انصراف به صفحه اصلی برمیگردد */
  const handleClose = () => {
    setOpenDialog(false)
    setOpenAlert(false)
    setIsNew(false)
    setCardItem({})
    setReadOnlyTime(false)
    setDisplayFinished(false)
    setReadOnlyScoreHour(false)
    setIsINCourses(false)
    setSelectedCompanies([])
    setChangeCompenyOK(false)
    setMainUnchangeable(false)
    setGetFapenCertifiStatus({})
    let path = '/app/DetailsListOfCourses'
    const newTabs = tabs.filter(t => t.path !== path)
    if (tabs.length === 1) return

    setTabs(newTabs)
    sessionStorage.setItem('tabs', JSON.stringify(newTabs))
  }

  //check start time of course with today
  async function checkTime (newBeginDate) {
    const today = moment().locale('fa').startOf('day') // تاریخ امروز شمسی
    const begin = moment
      .from(digitsFaToEn(newBeginDate), 'fa', 'jYYYY/jMM/jDD')
      .startOf('day')

    if (begin.isBefore(today)) {
      setReadOnlyTime(true)
      setIsINCourses(true)
    }
  }
  // روی faPen در صفحه  اصلی کلیک شود(همان مداد) این متد فراخوانی می شود
  /**
   * برای ویرایش اطلاعاتی که قبلا ذخیره شده اند از این تابع استفاده میشود.
   *
   * @async
   * @param {*} id
   * @returns {*}
   */
  const handleOpenEditDialog = async id => {
    if (id) {
      setLoading(true)
      setDisplayFinished(true)
      fetch(
        `${BASE_URL}/GetPWA_Training_WorkShopMasterRow?workShopMasterId=${id}`
      )
        .then(response => response.json())
        .then(data => {
          const newBeginDate = data.BeginDate
            ? convertGregorianToJalaaliDateOnly(data.BeginDate)
            : ''
          checkTime(newBeginDate)
          setBeginDate(
            data.BeginDate
              ? convertGregorianToJalaaliDateOnly(data.BeginDate)
              : ''
          )
          setFinalBeginDate(data.BeginDate)
          setEndDate(
            data.EndDate ? convertGregorianToJalaaliDateOnly(data.EndDate) : ''
          )
          setFinalEndDate(data.EndDate)
          setCertificateType(data.CertificateType)
          setCertificateValidityDate(
            data.CertificateValidityDate
              ? convertGregorianToJalaaliDateOnly(data.CertificateValidityDate)
              : ''
          )
          setFinalCertificateValidityDate(data.CertificateValidityDate)
          // setCost(data.Cost);
          setCost(Number(data.Cost).toLocaleString('fa-IR'))
          setSendCost(data.Cost)
          setCostPerPerson(Number(data.CostPerPerson).toLocaleString('fa-IR'))
          setSendCostPerPerson(data.CostPerPerson)
          setCourseHours(data.CourseHours)
          setExamDate(
            data.ExamDate
              ? convertGregorianToJalaaliDateOnly(data.ExamDate)
              : ''
          )
          setFinalExamDate(data.ExamDate)
          setHoldingLocation(data.HoldingLocation)
          setSelectedOptions({
            IsInOfficeTime: data.IsInOfficeTime,
            NeedCertificate: data.NeedCertificate,
            NeedEvaluate: data.NeedEvaluate
          })
          setNumberOfPeopleInCourse(data.NumberOfPeopleInCourse)
          setMinimumAttendanceHours(data.MinimumAttendanceHours)
          setMainAttendanceHours(data.CalculatedCourseHours)
          setMinimumScore(data.MinimumScore)
          setTrainingCode({
            value: data.PwaTrainingId,
            label: data.PwaTrainingDescription
            // pwaId: data.PwaTrainingId,
          })
setPrenumberOfCertificate(data.CertifyAlphaChar)
setLastUsedNumOfCertificate(data.LastAutoCertify)
          setCertificateType({
            // companies:null,
            label: data.PwaCertificateTypeDescription,
            // note:null,
            value: data.PwaCertificateTypeId
          })
          setTrainingGoalCode({
            // companies:null,
            label: data.PwaGoalTypeDescription,
            // note:null,
            value: data.PwaGoalTypeId
          })
          setMethodTypeCode({
            value: data.PwaMethodTypeId,
            label: data.PwaMethodTypeDescription
          })
          setResponsibleUserName({
            value: data.ResponsibleUserName,
            label: data.ResponsibleUserTitle
          })
          setResponsiblePositionCode({
            value: data.ResponsiblePositionCode,
            label: data.ResponsiblePositionName
          })
          //وضعیت گواهینامه
          const mapGetStatusVar = mapGetStatus(data.CertificateStatus)
          const foundCertStatus = certifiStatus.find(
            item => item.value === mapGetStatusVar
          )
          if (foundCertStatus) {
            setCertificateStatus(foundCertStatus)
            setGetFapenCertifiStatus(foundCertStatus)
          } else {
            setCertificateStatus(null)
            setGetFapenCertifiStatus(null)
          }

          //نوع سازمان
          const foundOrgType = orgType.find(
            item => item.value === data.OrganizerType
          )
          if (foundOrgType) {
            setOrganizerType(foundOrgType)
          } else {
            setOrganizerType(null)
          }
          setUnchangeable(data.Unchangeable)
          setMainUnchangeable(data.Unchangeable)
          fetchPersonnelWithPagination(masterID, PageNum, PageSize)
          const formattedTeacherslList = (
            data.PWA_Training_WorkShopTrainerList || []
          ).map(item => ({
            pwaTrainerTrainingCodeId: item.PwaTrainerTrainingCodeId,
            pwaWorkshopMasterId: item.PwaWorkshopMasterId,
            teacherCode: item.PwaTrainerId,
            teacherLabel: item.PwaTrainerDescription,
            textareaTeachers: item.Description,
            changesField: 'o'
          }))
          setTeachersList(formattedTeacherslList)
          setMainTeachersList(formattedTeacherslList)
          setSelectedCompanies(data.Companies)
          setLoading(false)
          setOpenDialog(true)
          setCardItem(data)
        })
        .catch(error => {
          setLoading(false)
          showToast(
            'error',
            'متاسفانه مشکلی پیش آمده است، لطفا با پشتیبانی تماس بگیرید.'
          )
          //console.error('Error fetching data:', error);
        })
    }
  }

  useEffect(() => {
    fetchPersonnelWithPagination(masterID, PageNum, PageSize)
  }, [PageNum])
  const [personnelToRender, setPersonnelToRender] = useState([])

  useEffect(() => {
    setPersonnelListChange(prevList => {
      const changeMap = new Map()

      // 1. تغییرات کاربر به جز آیتم‌های جدید ("i") و حذف شده ("o")
      prevList.forEach(item => {
        if (item && item.changesField !== 'o') {
          const key =
            item.pwaWorkshopDetailId === 0
              ? item.tempId
              : item.pwaWorkshopDetailId
          changeMap.set(key, item)
        }
      })

      // 2. ساخت لیست نهایی با اولویت داده‌های تغییر یافته غیر "i" و "o"
      const finalList = personnelList.map(item => {
        const key =
          item.pwaWorkshopDetailId === 0
            ? item.tempId
            : item.pwaWorkshopDetailId
        return changeMap.get(key) || item
      })

      // 3. آیتم‌های جدید با changesField === "i" که هنوز توی finalList نیستند
      const newItems = prevList.filter(
        item =>
          item &&
          item.changesField === 'i' &&
          // item.changesField === "d" &&  // فقط موارد جدید
          !finalList.some(
            existing =>
              (existing.pwaWorkshopDetailId === 0
                ? existing.tempId
                : existing.pwaWorkshopDetailId) ===
              (item.pwaWorkshopDetailId === 0
                ? item.tempId
                : item.pwaWorkshopDetailId)
          )
      )

      // 4. اضافه کردن آیتم‌های جدید به انتهای لیست
      const mergedList = [...finalList, ...newItems]

      // به‌روزرسانی لیست نمایش داده شده
      setPersonnelToRender(mergedList)

      return prevList
    })
  }, [personnelList])

  const fetchPersonnelWithPagination = async (
    workShopMasterId,
    PageNum,
    PageSize,
    searchName = ''
  ) => {
    try {
      const response = await fetch(
        `${BASE_URL}/GetPWA_Training_WorkShopDetailList_FilterWorkShopMasterRow?workShopMasterId=${workShopMasterId}&searchName=${searchName}&pageNumber=${PageNum}&pageSize=${PageSize}`
      )
      const data = await response.json()
      const formattedPersonnelList = (data || []).map(item => ({
        pwaWorkshopDetailId: item.PwaWorkshopDetailId,
        pwaWorkshopMasterId: item.PwaWorkshopMasterId,
        personCode: item.PersonnelCode,
        personLabel: item.EmployeeFullName,
        personCompany: item.CompanyId,
        score: item.Score,
        hourInClass: item.ClassAttendanceTime,
        certificateIssuanceDate: item.IssuanceOfCertificateDate,
        certificateIssuanceDateFA: item.IssuanceOfCertificateDate
          ? convertGregorianToJalaaliDateOnly(item.IssuanceOfCertificateDate)
          : '',
        certificateNumber: item.LicenseNumber,
        skillCertificateIssuanceDate: item.IssuanceOfSkillCertificateDate,
        skillCertificateNumber: item.SkillLicenseNumber,
        totalPages: item.totalPages,
        changesField: 'o'
      }))

      // return formattedPersonnelList
      setPersonnelList(formattedPersonnelList)
      // setMainPersonnelList(formattedPersonnelList)
      setToltalPage(data[0].totalPages)
      // return formattedPersonnelList
    } catch (error) {
      console.error('خطا در دریافت اطلاعات پرسنل:', error)
      return { data: [], totalCount: 0 }
    }
  }

  useEffect(() => {
    if (unchangeable) {
      setReadOnlyTime(true)
      setReadOnlyScoreHour(true)
    }
    // else {
    //   setReadOnlyTime(false);
    //   setReadOnlyScoreHour(false);
    // }
  }, [unchangeable])

  //save insert and edit
  /**
   * ارسال اطلاعات به سرور
   *
   * @async
   * @param {*} editcardItem  این متغیر برای مواقعی هست که اطلاعات قبلا در سرور بوده و الان ویرایش شده است
   * @variables {payload } موارد در این متغیر رذخیره خواهد شد و فرستاده خواهد شد به سرور
   * @returns {*}
   * validatios: فیلد های کد دوره آموزش - نوع گواهینامه - کد هدف - نوع روش - انتخاب یک پرسنل و یک مدرس - حتما باید تکمیل شده باشد
   * تاریخ شروع و تاریخ پایان نباید خالی باشند
   * اگر تیک اتمام دوره خورده باشد هیچ  عملیاتی را نمیتوان ذخیره کرد
   * بعد از ذخیره موفق به صفحه اصلی بر خواهد گشت. history.push
   */

  //برای تطبیق مقادیر فیلد وضعیت گواهینامه با تغییر فیلد نوع سازمان
  const mapStatus = status => {
    switch (status) {
      case 'I':
        return 'R'
      case 'NI':
        return 'NR'
      case 'NC':
        return 'NC'
      default:
        return status // اگر مورد دیگه‌ای بود همون برگرده
    }
  }
  const mapGetStatus = status => {
    switch (status) {
      case 'R':
        return 'I'
      case 'NR':
        return 'NI'
      case 'NC':
        return 'NC'
      default:
        return status // اگر مورد دیگه‌ای بود همون برگرده
    }
  }
  // console.log(
  //   '1414',
  //   'personnelToRender',
  //   personnelToRender,
  //   'personnelListChange',
  //   personnelListChange,
  //   certificateIssuanceDate,
  //   finalCertificateIssuanceDate
  // )
  const handleSubmitD = async editcardItem => {
    var begin, end, exam, certi
    const finalPerChangeList = await compareAndSendDataPersoChange()
    const finalDetailsDataTeacher = await compareAndSendDataTeacher()
    if (mainUnchangeable) {
      showToast('error', 'شما قبلا اتمام دوره را زده اید.')
      handleClose()
      return
    }
    if (Object.keys(trainingCode).length === 0) {
      showToast('warn', 'لطفا فیلد کد دوره آموزش را انتخاب نمایید.')
      return
    } else if (Object.keys(trainingGoalCode).length === 0) {
      showToast('warn', 'لطفا کد هدف را انتخاب نمایید.')
      return
    } else if (Object.keys(methodTypeCode).length === 0) {
      showToast('warn', 'لطفا نوع روش را انتخاب نمایید.')
      return
    } else if (Object.keys(certificateType).length === 0) {
      showToast('warn', 'لطفا نوع گواهینامه را انتخاب نمایید.')
      return
    } else if (personnelToRender.length === 0) {
      showToast('warn', 'لطفا پرسنل را اضافه کنید.')
      return
    } else if (teachersList.length === 0) {
      showToast('warn', 'لطفا مدرس را اضافه کنید.')
      return
    }
    if (endDate === '' || beginDate === '') {
      showToast('error', 'تاریخ شروع و پایان نمیتواند خالی باشد.')
      return
    }
    if (endDate) {
      begin = moment.from(digitsFaToEn(beginDate), 'fa', 'jYYYY/jMM/jDD')
      end = moment.from(digitsFaToEn(endDate), 'fa', 'jYYYY/jMM/jDD')
      if (end.isBefore(begin)) {
        showToast('warn', 'تاریخ پایان اشتباه وارد شده است.')
        return
      }
    }
    if (examDate) {
      end = moment.from(digitsFaToEn(endDate), 'fa', 'jYYYY/jMM/jDD')
      exam = moment.from(digitsFaToEn(examDate), 'fa', 'jYYYY/jMM/jDD')
      if (exam.isBefore(end)) {
        showToast('warn', ' تاریخ آزمون اشتباه وارد شده است.')
        return
      }
    }
    if (certificateValidityDate) {
      certi = moment.from(
        digitsFaToEn(certificateValidityDate),
        'fa',
        'jYYYY/jMM/jDD'
      )
      exam = moment.from(digitsFaToEn(examDate), 'fa', 'jYYYY/jMM/jDD')
      if (certi.isBefore(exam)) {
        showToast('warn', 'تاریخ اعتبار گواهینامه اشتباه وارد شده است.')
        return
      }
    }
    if (editcardItem.PwaWorkshopMasterId > 0) {
      const payload = {
        pwaWorkshopMasterIdField: editcardItem.PwaWorkshopMasterId,
        pwaTrainingIdField: trainingCode.value,
        pwaTrainingDescriptionField: trainingCode.label,
        beginDateField: finalBeginDate,
        endDateField: finalEndDate,
        minimumScoreField: minimumScore,
        minimumAttendanceHoursField: minimumAttendanceHours,
        holdingLocationField: holdingLocation,
        examDateField: finalExamDate,
        numberOfPeopleInCourseField: numberOfPeopleInCourse,
        costField: sendCost,
        isInOfficeTimeField: selectedOptions?.IsInOfficeTime || false,
        certificateValidityDateField: finalCertificateValidityDate,
        needCertificateField: selectedOptions?.NeedCertificate || false,
        needEvaluateField: selectedOptions?.NeedEvaluate || false,
        organizerTypeField: organizerType.value,
        certificateTypeField: 0,
        certificateStatusField:
          organizerType.value === 'IO'
            ? certificateStatus.value
            : mapStatus(certificateStatus.value),
        responsibleUserNameField: responsibleUserName.value,
        responsiblePositionCodeField: responsiblePositionCode.value,
        costPerPersonField: sendCostPerPerson,
        pwaCertificateTypeIdField: certificateType.value || null,
        pwaGoalTypeIdField: trainingGoalCode.value,
        pwaMethodTypeIdField: methodTypeCode.value,
        pwaCertificateTypeDescriptionField: '',
        pwaGoalTypeDescriptionField: '',
        pwaMethodTypeDescriptionField: '',
        courseHoursField: courseHours,
        unchangeableField: unchangeable,
        calculatedCourseHoursField: 0,
        certifyAlphaCharField: prenumberOfCertificate || '',
        lastAutoCertifyField: lastUsedNumOfCertificate,
        companiesField: selectedCompanies,
        changeCompaniesField: changeCompenyOK,

        pWA_Training_WorkShopDetailEditListField: finalPerChangeList.map(
          elem => {
            return {
              companyIdField: elem.personCompany,
              pwaWorkshopDetailIdField: elem.pwaWorkshopDetailId,
              pwaWorkshopMasterIdField: elem.pwaWorkshopMasterId,
              personnelCodeField: elem.personCode,
              employeeFullNameField: elem.personLabel,
              scoreField: elem.score,
              classAttendanceTimeField: elem.hourInClass,
              issuanceOfCertificateStatusField: '',
              issuanceOfCertificateDateField: elem.certificateIssuanceDate,
              licenseNumberField: elem.certificateNumber,
              issuanceOfSkillCertificateDateField:
                elem.finalSkillCertificateIssuanceDate,
              skillLicenseNumberField: elem.skillCertificateNumber,
              changesField: elem.changesField
            }
          }
        ),

        pWA_Training_WorkShopTrainerEditListField: finalDetailsDataTeacher.map(
          elem => {
            return {
              pwaTrainerTrainingCodeIdField: elem.pwaTrainerTrainingCodeId,
              pwaWorkshopMasterIdField: elem.pwaWorkshopMasterId,
              // pwaTrainerTrainingCodeIdField: 0,
              // pwaWorkshopMasterIdField: 0,
              pwaTrainerIdField: elem.teacherCode,
              pwaTrainerDescriptionField: elem.teacherLabel,
              descriptionField: elem.textareaTeachers,
              changesField: elem.changesField
            }
          }
        )
      }
      try {
        setLoading(true)
        const response = await fetch(
          `${BASE_URL}/UpdatePWA_Training_WorkShopMaster`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
          }
        )
        const data = await response.json()
        if (response.ok) {
          if (data.IsInsert === true) {
            setLoading(false)
            showToast('success', ' با موفقیت ویرایش یافت.')
            history.push({
              pathname: '/app/ListOfCourses',
              state: { message: ' با موفقیت ویرایش یافت.', reLoadPage: true }
            })
            getCoursesAll(text, PageNum, PageSize)
          } else {
            setLoading(false)
            showToast('error', data.Note)
            return
          }
        }
      } catch (error) {
        setLoading(false)
        showToast(
          'error',
          'متاسفانه مشکلی پیش آمده است، لطفا با پشتیبانی تماس بگیرید.'
        )
        // console.error("Error fetching data:", error);
      }
    } else {
      try {
        const payload = {
          pwaWorkshopMasterIdField: 0,
          pwaTrainingIdField: trainingCode.value,
          pwaTrainingDescriptionField: '',
          beginDateField: finalBeginDate,
          endDateField: finalEndDate,
          minimumScoreField: minimumScore,
          minimumAttendanceHoursField: minimumAttendanceHours,
          holdingLocationField: holdingLocation,
          examDateField: finalExamDate,
          numberOfPeopleInCourseField: numberOfPeopleInCourse || 0,
          costField: sendCost,
          isInOfficeTimeField: selectedOptions?.IsInOfficeTime || false,
          certificateValidityDateField: finalCertificateValidityDate,
          needCertificateField: selectedOptions?.NeedCertificate || false,
          needEvaluateField: selectedOptions?.NeedEvaluate || false,
          organizerTypeField: organizerType.value,
          certificateTypeField: 0,
          certificateStatusField:
            organizerType.value === 'IO'
              ? certificateStatus.value
              : mapStatus(certificateStatus.value),
          responsibleUserNameField: responsibleUserName.value,
          responsibleUserTitleField: '',
          responsiblePositionCodeField: responsiblePositionCode.value,
          responsiblePositionNameField: '',
          costPerPersonField: sendCostPerPerson,
          pwaCertificateTypeIdField: certificateType.value || null,
          pwaGoalTypeIdField: trainingGoalCode.value,
          pwaMethodTypeIdField: methodTypeCode.value,
          pwaCertificateTypeDescriptionField: '',
          pwaGoalTypeDescriptionField: '',
          pwaMethodTypeDescriptionField: '',
          // certifySkillAlphaCharField: certifySkillAlphaChar,
          // lastAutoCertifySkillField: lastAutoCertifySkill,
          courseHoursField: courseHours,
          unchangeableField: unchangeable,
          calculatedCourseHoursField: 0,
          certifyAlphaCharField: prenumberOfCertificate || '',
          lastAutoCertifyField: lastUsedNumOfCertificate,
          companiesField: selectedCompanies,

          pWA_Training_WorkShopDetailListField: personnelListChange.map(
            elem => {
              return {
                companyIdField: elem.personCompany,
                pwaWorkshopDetailIdField: 0,
                pwaWorkshopMasterIdField: 0,
                personnelCodeField: elem.personCode,
                employeeFullNameField: elem.personLabel,
                scoreField: elem.score,
                classAttendanceTimeField: elem.hourInClass,
                issuanceOfSkillCertificateDateField:
                  elem.skillCertificateIssuanceDate,
                issuanceOfCertificateStatusField: '',
                issuanceOfCertificateDateField: elem.certificateIssuanceDate,
                licenseNumberField: elem.certificateNumber,
                skillLicenseNumberField: elem.skillCertificateNumber
                // changesField: elem.changesField,
              }
            }
          ),

          pWA_Training_WorkShopTrainerListField: teachersList.map(elem => {
            return {
              pwaTrainerTrainingCodeIdField: elem.pwaTrainerTrainingCodeId,
              pwaWorkshopMasterIdField: elem.pwaWorkshopMasterId,
              // pwaTrainerTrainingCodeIdField: 0,
              // pwaWorkshopMasterIdField: 0,
              pwaTrainerIdField: elem.teacherCode,
              pwaTrainerDescriptionField: '',
              descriptionField: elem.textareaTeachers
            }
          })
        }
        setLoading(true)

        const response = await fetch(
          `${BASE_URL}/PostPWA_Training_WorkShopMaster`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
          }
        )
        const data = await response.json()
        if (response.ok) {
          if (data.IsInsert === true) {
            setLoading(false)
            showToast('success', data.Note)
            history.push({
              pathname: '/app/ListOfCourses',
              state: { message: data.Note, reLoadPage: true }
            })
            getCoursesAll(text, PageNum, PageSize) // بروزرسانی لیست
          } else {
            setLoading(false)
            showToast('error', data.Note)
            return
          }
        }
      } catch (error) {
        setLoading(false)
        showToast(
          'error',
          'متاسفانه مشکلی پیش آمده است، لطفا با پشتیبانی تماس بگیرید.'
        )
        // console.error("Error fetching data:", error);
      }
    }
    setReadOnlyTime(false)
    setCardItem({})
    handleClose()
    setCardItem({})
    setDisplayFinished(false)
    setIsINCourses(false)
    setSelectedCompanies([])
    setChangeCompenyOK(false)
    setGetFapenCertifiStatus({})
  }
  // async function duplicateFunc () {
  //   fetch(
  //     `${BASE_URL}/CheckWorkshopDetailRow?workShopMasterId=${masterID}&personnelCode=${personsData.value}`
  //   )
  //     .then(response => {
  //       console.log('response', response,response.bodyUsed)
  //       return response.bodyUsed
  // })
  //     .catch(error => {
  //       showToast(
  //         'error',
  //         'متاسفانه مشکلی پیش آمده است، لطفا با پشتیبانی تماس بگیرید.'
  //       )
  //     })
  // }
  //save personel data in accardeon

  async function duplicateFunc () {
    try {
      const response = await fetch(
        `${BASE_URL}/CheckWorkshopDetailRow?workShopMasterId=${masterID}&personnelCode=${personsData.value}`
      )
      const result = await response.json()
      return result // حتما مقدار را return کن
    } catch (error) {
      showToast(
        'error',
        'متاسفانه مشکلی پیش آمده است، لطفا با پشتیبانی تماس بگیرید.'
      )
    }
  }

  const handleSavePersonnel = async event => {
    event.preventDefault()
    if (!personsData.value) {
      alert('کد پرسنل را انتخاب کنید')
      return
    }
    let dupliCheck
    if (masterID) {
      const item = personnelListChange.find(
        item =>
          item.personCode === personsData.value && item.changesField === 'd'
      )
      if (item) {
        if (item.changesField !== 'd') {
          if (pwaIDindx === undefined) {
            dupliCheck = await duplicateFunc()
          }
        }
      } else {
        if (pwaIDindx === undefined) {
          dupliCheck = await duplicateFunc()
        }
      }
    }

    if (dupliCheck === false) {
      showToast('warn', ' این پرسنل قبلا اضافه شده است.')
      return
    }
    const duplicateIndex = personnelToRender.findIndex(
      (item, index) =>
        item.personCode === personsData.value &&
        index !== editingIndex &&
        item.changesField !== 'd'
    )

    if (duplicateIndex !== -1) {
      showToast('warn', ' این پرسنل قبلا اضافه شده است.')
      return
    }

    const generateTempId = () => `temp-${Date.now()}-${Math.random()}`
    const personCodeUnic = personsData.value
    const indexInChangeList = personnelListChange.findIndex(
      item => item.personCode === personCodeUnic
    )

    // ساخت آبجکت جدید پرسنل
    const newPersonnel = {
      pwaWorkshopDetailId:
        editingIndex !== null &&
        personnelToRender[editingIndex]?.pwaWorkshopDetailId
          ? personnelToRender[editingIndex].pwaWorkshopDetailId
          : 0,
      pwaWorkshopMasterId:
        editingIndex !== null &&
        personnelToRender[editingIndex]?.pwaWorkshopMasterId
          ? personnelToRender[editingIndex].pwaWorkshopMasterId
          : 0,
      personCode: personsData.value,
      personLabel: personsData.label,
      personCompany:
        personsData.companyId !== undefined && personsData.companyId !== null
          ? personsData.companyId
          : personnelToRender[editingIndex].personCompany,
      score: score,
      hourInClass: hourInClass,
      certificateIssuanceDate: finalCertificateIssuanceDate,
      certificateIssuanceDateFA: certificateIssuanceDate,
      certificateNumber: certificateNumber,
      skillCertificateIssuanceDate: finalSkillCertificateIssuanceDate,
      skillCertificateNumber: skillCertificateNumber,
      changesField:
        editingIndex !== null &&
        personnelToRender[editingIndex]?.pwaWorkshopDetailId !== 0
          ? 'u'
          : 'i',
      tempId: generateTempId()
    }

    const newChangePersonnel = {
      pwaWorkshopDetailId:
        indexInChangeList !== null &&
        personnelListChange[indexInChangeList]?.pwaWorkshopDetailId
          ? personnelListChange[indexInChangeList].pwaWorkshopDetailId
          : 0,
      pwaWorkshopMasterId:
        indexInChangeList !== null &&
        personnelListChange[indexInChangeList]?.pwaWorkshopMasterId
          ? personnelListChange[indexInChangeList].pwaWorkshopMasterId
          : 0,
      personCode: personsData.value,
      personLabel: personsData.label,
      personCompany:
        personsData.companyId !== undefined && personsData.companyId !== null
          ? personsData.companyId
          : indexInChangeList !== -1 && personnelListChange[indexInChangeList]
          ? personnelListChange[indexInChangeList].personCompany
          : null,
      score: score,
      hourInClass: hourInClass,
      certificateIssuanceDate: finalCertificateIssuanceDate,
      certificateIssuanceDateFA: certificateIssuanceDate,
      certificateNumber: certificateNumber,
      skillCertificateIssuanceDate: finalSkillCertificateIssuanceDate,
      skillCertificateNumber: skillCertificateNumber,
      changesField:
        indexInChangeList !== null &&
        personnelListChange[indexInChangeList]?.pwaWorkshopDetailId !== 0
          ? 'u'
          : 'i'
    }

    // console.log('54', newPersonnel, newChangePersonnel)
    if (editingIndex !== null) {
      // ویرایش مورد موجود
      setPersonnelToRender(prev => {
        const updated = [...prev]
        updated[editingIndex] = newPersonnel
        return updated
      })
      if (indexInChangeList > -1) {
        setPersonnelListChange(prev => {
          const updated = [...prev]
          updated[indexInChangeList] = newChangePersonnel
          return updated
        })
      } else {
        setPersonnelListChange(prev => [...prev, newPersonnel])
      }
    } else {
      // افزودن مورد جدید
      // setPersonnelList(prev => [...prev, newPersonnel])
      setPersonnelToRender(prev => [...prev, newPersonnel])
      setPersonnelListChange(prev => [...prev, newPersonnel])
      // setMainPersonnelList(prev => [...prev, newPersonnel])
    }
    //setPersonnelList((prev) => [...prev, newPersonnel]);
    // پاک کردن فرم و بستن دیالوگ
    setPersonsData({})
    setScore(0)
    setHourInClass(0)
    setCertificateIssuanceDate('')
    setCertificateNumber('')
    // setSkillCertificateIssuanceDate("");
    setEditingIndex(null)
    setSkillCertificateNumber()
    handleCloseDialogPrerequisites()
    setEditNamePerson(false)
    setFinalCertificateIssuanceDate('')
    if (openINRow) {
      setOpenINRow(false)
    }
    if (editIndexFapen) {
      setEditIndexFapen(false)
    }
  }

  //save teachers data in accardeon
  const handleSaveTeachers = event => {
    event.preventDefault()

    if (!teachersData.value) {
      showToast('warn', ' کد مدرس را انتخاب کنید.')
      // alert("کد مدرس را انتخاب کنید");
      return
    }
    const duplicateIndex = teachersList.findIndex(
      (item, index) =>
        item.teacherCode === teachersData.value && index !== editingteacherIndex
    )

    if (duplicateIndex !== -1) {
      showToast('warn', ' این مدرس قبلا اضافه شده است.')
      return
    }

    const findIDX = mainTeachersList.findIndex(
      item => item.pwaTrainerTrainingCodeId === pwaIDTeaindx
    )
    // ساخت آبجکت جدید پرسنل
    const newTeachers = {
      pwaTrainerTrainingCodeId:
        editingteacherIndex !== null &&
        teachersList[editingteacherIndex]?.pwaTrainerTrainingCodeId
          ? teachersList[editingteacherIndex].pwaTrainerTrainingCodeId
          : 0,
      pwaWorkshopMasterId:
        editingteacherIndex !== null &&
        teachersList[editingteacherIndex]?.pwaWorkshopMasterId
          ? teachersList[editingteacherIndex].pwaWorkshopMasterId
          : 0,

      teacherCode: teachersData.value,
      teacherLabel: teachersData.label,
      textareaTeachers: textareaTeachers,
      // changesField: editingteacherIndex !== null ? "u" : "i",
      changesField:
        editingteacherIndex !== null &&
        teachersList[editingteacherIndex]?.pwaTrainerTrainingCodeId !== 0
          ? 'u'
          : 'i'
    }

    const newMainTeachers = {
      pwaTrainerTrainingCodeId:
        findIDX !== null && mainTeachersList[findIDX]?.pwaTrainerTrainingCodeId
          ? mainTeachersList[findIDX].pwaTrainerTrainingCodeId
          : 0,
      pwaWorkshopMasterId:
        findIDX !== null && mainTeachersList[findIDX]?.pwaWorkshopMasterId
          ? mainTeachersList[findIDX].pwaWorkshopMasterId
          : 0,

      teacherCode: teachersData.value,
      teacherLabel: teachersData.label,
      textareaTeachers: textareaTeachers,
      // changesField: findIDX !== null ? "u" : "i",
      changesField:
        findIDX !== null &&
        mainTeachersList[findIDX]?.pwaTrainerTrainingCodeId !== 0
          ? 'u'
          : 'i'
    }
    if (editingteacherIndex !== null) {
      // ویرایش مورد موجود
      setTeachersList(prev => {
        const updated = [...prev]
        updated[editingteacherIndex] = newTeachers
        return updated
      })
      setMainTeachersList(prev => {
        const updated = [...prev]
        updated[findIDX] = newMainTeachers
        return updated
      })
    } else {
      // افزودن مورد جدید
      setTeachersList(prev => [...prev, newTeachers])
      setMainTeachersList(prev => [...prev, newTeachers])
    }

    // setTeachersList((prev) => [...prev, newTeachers]);

    // پاک کردن فرم و بستن دیالوگ
    setTeachersData({})
    setEditingteacherIndex(null)
    setTextareaTeachers('')
    handleCloseDialogTeachers()
    setEditNameTea(false)
    if (openINRowTe) {
      setOpenINRowTe(false)
    }
    if (editIndexFapenTe) {
      setEditIndexFapenTe(false)
    }
  }

  //delete persons & Teachers accardeon
  const handleDeletePrersons = indexToRemove => {
    const selectedItem = personnelToRender[indexToRemove]
    const personCodeToRemove = selectedItem.personCode

    // اگه این آیتم جدید هست، فقط از لیست‌ها حذفش کن
    if (selectedItem.pwaWorkshopDetailId === 0) {
      setPersonnelToRender(prev => prev.filter((_, i) => i !== indexToRemove))
      setPersonnelListChange(prev =>
        prev.filter(item => item.personCode !== personCodeToRemove)
      )
      return
    }

    // برای آیتم‌های سروری (pwaWorkshopDetailId > 0)
    setPersonnelListChange(prev => {
      // پیدا کردن اندیس آیتم با همان personCode
      const idx = prev.findIndex(item => item.personCode === personCodeToRemove)

      if (idx !== -1) {
        // اگر پیدا شد، changesField رو به 'd' تغییر بده
        const updated = [...prev]
        updated[idx] = { ...updated[idx], changesField: 'd' }
        return updated
      } else {
        // اگر پیدا نشد، یعنی هنوز تو personnelListChange نیست، پس اضافه‌ش کن
        return [...prev, { ...selectedItem, changesField: 'd' }]
      }
    })

    // بروز کردن personnelToRender هم changesField به 'd' می‌خواد
    setPersonnelToRender(prev =>
      prev.map((item, i) =>
        i === indexToRemove ? { ...item, changesField: 'd' } : item
      )
    )

    // اگر لازم داری می‌تونی مشابهش برای mainPersonnelList هم انجام بدی
    // setMainPersonnelList(...) در صورت نیاز
  }

  const compareAndSendDataPersoChange = async () => {
    const priority = { d: 0, u: 1, i: 2 }

    const sortedList = personnelListChange.slice().sort((a, b) => {
      return priority[a.changesField] - priority[b.changesField]
    })
    return sortedList
  }
  useEffect(() => {
    if (Array.isArray(mainPersonnelList)) {
      setMainPersonnelList(mainPersonnelList.filter(item => item !== undefined))
    }
  }, [personnelList])

  const handleDeleteTeacherss = indexToRemove => {
    const item0 = teachersList[indexToRemove].pwaTrainerTrainingCodeId

    const findIDX = mainTeachersList.findIndex(
      item => item.pwaTrainerTrainingCodeId === item0
    )

    setTeachersList(prev => prev.filter((_, index) => index !== indexToRemove))

    const mainSetD = mainTeachersList.map((elem, index) => {
      if (elem.pwaTrainerTrainingCodeId > 0) {
        return index === findIDX ? { ...elem, changesField: 'd' } : elem
      }
    })
    setMainTeachersList(mainSetD)
  }

  const compareAndSendDataTeacher = async () => {
    const itemsWithNotUndefined = mainTeachersList.filter(
      item => item !== undefined
    )

    // حذف آیتم‌هایی که changesField برابر 'o' هست
    const filteredItems = itemsWithNotUndefined.filter(
      item => item.changesField !== 'o'
    )

    // گرفتن فقط آیتم‌هایی با changesField = 'd' از filteredItems (اگر نیاز داری)
    const itemsWithD = filteredItems.filter(item => item.changesField === 'd')

    // ادغام با teachersList (که فکر کنم شامل داده‌های اصلی هست)
    const finalData = teachersList.concat(itemsWithD)

    // مرتب‌سازی طبق اولویت: d > u > i
    const priority = { d: 0, u: 1, i: 2 }

    finalData.sort(
      (a, b) => priority[a.changesField] - priority[b.changesField]
    )
    const datafinal = finalData.filter(item => item.changesField !== 'o')
    return datafinal
  }

  useEffect(() => {
    setMainTeachersList(mainTeachersList.filter(item => item !== undefined))
  }, [teachersList])

  //edit persons & Teachers accardeon
  const handleEditPersons = async index => {
    setOpenINRow(false)
    setEditNamePerson(true)
    const item = personnelToRender[index]
    setPwaIDindx(item.pwaWorkshopDetailId)
    //await getTrainerCodeLookupPerson(trainingCode.value);
    setPersonsData({ value: item.personCode, label: item.personLabel })
    setScore(item.score)
    setHourInClass(item.hourInClass)
    // setCertificateIssuanceDate(
    //   convertGregorianToJalaaliDateOnly(item.certificateIssuanceDate)
    // );
    // setCertificateIssuanceDate(item.certificateIssuanceDate);
    setCertificateIssuanceDate(
      item.certificateIssuanceDate
        ? convertGregorianToJalaaliDateOnly(item.certificateIssuanceDate)
        : ''
    )
    setFinalCertificateIssuanceDate(item.certificateIssuanceDate)
    setCertificateNumber(item.certificateNumber)
    // setSkillCertificateIssuanceDate(item.skillCertificateIssuanceDate);
    setSkillCertificateNumber(item.skillCertificateNumber)

    setEditingIndex(index)
    setOpenDialogPrerequisites(true)
  }

  const handleEditTeachers = async index => {
    setOpenINRowTe(false)
    setEditNameTea(true)
    const item = teachersList[index]
    setPwaIDTeaindx(item.pwaTrainerTrainingCodeId)

    //await getTrainerCodeLookupPerson(trainingCode.value);
    setTeachersData({ value: item.teacherCode, label: item.teacherLabel })
    setTextareaTeachers(item.textareaTeachers)

    setEditingteacherIndex(index)
    setOpenDialogTeachers(true)
  }

  return (
    <>
      {loading === true && (
        <div>
          <Backdrop
            sx={theme => ({ color: '#fff', zIndex: theme.zIndex.drawer + 1 })}
            open={loading}
          >
            <CircularProgress color='inherit' />
          </Backdrop>
        </div>
      )}
      <div className='content-wrapper mt-1'>
        <Toast ref={myToast01} position='top-center' />
        <div
          className='container-xxl flex-grow-1 container-p-y'
          style={{ marginTop: '1rem' }}
        >
          <h5 className='py-2 breadcrumb-wrapper mb-1'>
            <span className='text-muted fw-light'>&zwnj;منو /</span> لیست
            برگزاري دوره &zwnj;
          </h5>

          <div className='col-12 card mb-2'>
            <form>
              <div
                style={{
                  marginBottom: '1rem',
                  padding: '0.5rem'
                }}
              >
                <div className='card-body'>
                  <div className='row d-flex justify-content-start'>
                    <ThemeProvider theme={theme}>
                      <div
                        className='col-12 col-lg-12 col-md-12 col-sm-12 flex gap-2 gap-xxl-2 gap-xl-2 gap-lg-2 gap-md-2 gap-sm-2'
                        style={{
                          marginTop: '10px',
                          borderRadius: '6px',
                          color: 'rgba(0, 0, 0, 0.87)',
                          display: 'flex',
                          justifyContent: 'flex-end',
                          flexWrap: 'nowrap'
                        }}
                      >
                        <div
                          style={{
                            position: 'fixed',
                            bottom: '0',
                            left: '0',
                            width: '100vw',
                            height: '90vh',
                            backgroundColor: 'white',
                            // zIndex: 1300,
                            overflowY: 'auto'
                          }}
                        >
                          <AppBar
                            sx={{
                              position: 'relative',
                              backgroundColor: '#9b91d5'
                            }}
                          >
                            <Toolbar>
                              <div
                                style={{ width: '100%', textAlign: 'right' }}
                              >
                                <Typography
                                  sx={{ mr: 0, flex: 1, fontSize: '14px' }}
                                  variant='h3'
                                  component='p'
                                >
                                  لیست برگزاری دوره &zwnj; / جزئیات برگزاری دوره
                                </Typography>
                              </div>
                            </Toolbar>
                          </AppBar>
                          <List
                            sx={{
                              padding: '30px 140px',
                              '@media (max-width: 992px)': {
                                padding: '30px 20px'
                              },
                              '@media (max-width: 1200px)': {
                                padding: '30px 25px'
                              }
                            }}
                            className='d-flex justify-content-start'
                          >
                            <div
                              className='flex row col-12'
                              style={{
                                boxShadow: '0px 0px 5px gray',
                                padding: '20px 20px',
                                borderRadius: '5px'
                              }}
                            >
                              <div className='dropdown mb-sm-3 col-12 col-xxl-3 col-xl-4 col-lg-4 col-md-5 '>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  انتخاب شرکت
                                </label>
                                <button
                                  // isDisabled={!ediatable}
                                  // disabled={!ediatable}
                                  disabled={readOnlyTime}
                                  className='btn btn-primary col-4 form-control text-center dropdown-toggle'
                                  type='button'
                                  id='dropdownMenuButton'
                                  data-bs-toggle='dropdown'
                                  aria-expanded='false'
                                  style={{
                                    boxSizing: 'border-box',
                                    padding: '2px 10px',
                                    position: 'relative',
                                    fontSize: '11px',
                                    height: '63px'
                                  }}
                                >
                                  <div
                                    style={{
                                      width: '94%',
                                      whiteSpace: 'wrap',
                                      overflow: 'hidden',
                                      overflowX: 'hidden',
                                      // overflowY:'scroll',
                                      boxSizing: 'border-box',
                                      padding: '2px 2px'
                                    }}
                                  >
                                    {selectedCompanies?.length > 0
                                      ? selectedCompanies.map((id, idx) => {
                                          const company = companies.find(
                                            c => c.id === id
                                          )
                                          return (
                                            <span
                                              key={idx}
                                              style={{ marginRight: '5px' }}
                                            >
                                              {company
                                                ? `- ${company.name} -`
                                                : 'نامشخص'}
                                            </span>
                                          )
                                        })
                                      : '...'}
                                  </div>
                                </button>
                                <ul
                                  className='dropdown-menu col-11 col-xl-12 col-lg-11 col-md-11 px-1 mt-1'
                                  aria-labelledby='dropdownMenuButton'
                                  onClick={e => e.stopPropagation()}
                                  // style={{
                                  //   visibility: !ediatable  ? "hidden" : "visible",
                                  // }}
                                >
                                  {companies.map(company => (
                                    <li key={company.id}>
                                      <div className='form-check'>
                                        <input
                                          className='form-check-input'
                                          type='checkbox'
                                          value={company.id || ''}
                                          id={`companyCheckbox-${company.id}`}
                                          onChange={handleCheckboxChangeD}
                                          // checked={selectedCompanies.includes(
                                          //   company.id
                                          // )}
                                          checked={(
                                            selectedCompanies || []
                                          ).includes(company.id)}
                                        />
                                        <label
                                          className='form-check-label'
                                          style={{ fontSize: '12.5px' }}
                                          htmlFor={`companyCheckbox-${company.id}`}
                                        >
                                          {company.name}
                                        </label>
                                      </div>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className='col-12 col-xxl-2 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  نام کاربري مسئول
                                </label>
                                <input
                                  className='form-control text-start'
                                  type='text'
                                  value={responsibleUserName.label || ''}
                                  style={{
                                    height: '36px',
                                    fontSize: '10.666px'
                                  }}
                                  readOnly
                                />
                              </div>
                              <div className='col-12 col-xxl-2 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  پست سازمانی تایید کننده
                                </label>
                                <input
                                  className='form-control text-start'
                                  type='text'
                                  value={responsiblePositionCode.label || ''}
                                  style={{
                                    height: '36px',
                                    fontSize: '10.666px'
                                  }}
                                  readOnly
                                />
                              </div>
                              <div className='col-12 col-xxl-3 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  دوره آموزش
                                </label>
                                <AsyncPaginate
                                  key={`trainingCode-type-${
                                    trainingCode?.value || 'empty'
                                  } -${filterdTrainingCode.length}-${
                                    selectedCompanies?.length
                                  }`}
                                  isDisabled={readOnlyTime}
                                  loadOptions={loadTrainigCodeData}
                                  value={
                                    trainingCode?.label ? trainingCode : null
                                  }
                                  onChange={selected => {
                                    if (selected) {
                                      setTrainingCode(selected)
                                    } else {
                                      setTrainingCode({})
                                    }
                                  }}
                                  onInputChange={inputValue => {
                                    setTextTrain(inputValue)
                                    return inputValue
                                  }}
                                  placeholder='...'
                                  isClearable
                                  additional={{ page: 0 }}
                                  isSearchable
                                  styles={{
                                    control: provided => ({
                                      ...provided,
                                      fontSize: '10.666px'
                                    }),
                                    option: provided => ({
                                      ...provided,
                                      fontSize: '12px'
                                    })
                                  }}
                                  // className={{heightSet}}
                                  // class={heightSet}
                                />
                              </div>
                              <div className='d-flex flex-column col-12 col-xxl-2 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  تاریخ شروع
                                </label>
                                <DatePicker
                                  style={{
                                    height: '36px',
                                    fontSize: '11.666px'
                                  }}
                                  readOnly={readOnlyTime}
                                  calendar={persian}
                                  locale={persian_fa}
                                  name='dats'
                                  onChange={changeHandlerBeginDate}
                                  value={beginDate || ''}
                                  inputClass='form-control text-start '
                                ></DatePicker>
                              </div>
                              <div className='d-flex flex-column col-12 col-xxl-2 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  تاریخ پایان
                                </label>
                                <DatePicker
                                  style={{
                                    height: '36px',
                                    fontSize: '11.666px'
                                  }}
                                  // readOnly={readOnlyTime}
                                  readOnly={unchangeable}
                                  className='col-3'
                                  calendar={persian}
                                  locale={persian_fa}
                                  name='dats'
                                  onChange={changeHandleEndDate}
                                  value={finalEndDate === '' ? '' : endDate}
                                  inputClass='col-2 form-control text-start '
                                  //highlightToday={false}
                                  onOpenPickNewDate={false}
                                ></DatePicker>
                              </div>
                              <div className='d-flex flex-column col-12 col-xxl-2 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  تاریخ آزمون
                                </label>
                                <DatePicker
                                  style={{
                                    height: '36px',
                                    fontSize: '11.666px'
                                  }}
                                  readOnly={unchangeable}
                                  // readOnly={readOnlyTime}
                                  calendar={persian}
                                  locale={persian_fa}
                                  // render={<InputIcon />}
                                  // animations={[size()]}
                                  name='dats'
                                  onChange={changeHandlerExamDate}
                                  value={examDate || ''}
                                  inputClass='form-control text-start '
                                  //highlightToday={false}
                                  onOpenPickNewDate={false}
                                ></DatePicker>
                              </div>
                              <div className='col-12 col-xxl-3 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  محل برگزاری
                                </label>
                                <textarea
                                  // readOnly={readOnlyTime}
                                  disabled={unchangeable}
                                  className='form-control text-start'
                                  type='text'
                                  value={holdingLocation || ''}
                                  onChange={e =>
                                    setHoldingLocation(e.target.value)
                                  }
                                  style={{
                                    height: '38px',
                                    overflowY: 'auto',
                                    resize: 'none',
                                    fontSize: '10.666px'
                                  }}
                                />
                              </div>
                              <div className='col-12 col-xxl-2 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  نوع سازمان
                                </label>
                                <AsyncPaginate
                                  isDisabled={unchangeable}
                                  value={organizerType || ''}
                                  loadOptions={loadORGOptions}
                                  onChange={selected => {
                                    if (selected) {
                                      setOrganizerType({
                                        value: selected.value,
                                        label: selected.label
                                      })
                                    } else {
                                      setOrganizerType(null)
                                    }
                                  }}
                                  styles={{
                                    control: provided => ({
                                      ...provided,
                                      fontSize: '10.666px'
                                    }),
                                    option: provided => ({
                                      ...provided,
                                      fontSize: '12px'
                                    })
                                  }}
                                />
                              </div>
                              <div className='col-12 col-xxl-3 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  هدف دوره آموزشی
                                </label>
                                <AsyncPaginate
                                  key={`trainingGoalCode-type-${
                                    trainingGoalCode?.value || 'empty'
                                  }-${filterdTrainingCode.length} - ${
                                    selectedCompanies?.length
                                  }`} // اضافه کردن key برای فورس رندر
                                  // value={certificateType}
                                  // loadOptions={
                                  //   filterdTrainingGoalCode?.length > 0
                                  //     ? loadTrainingGoalCode
                                  //     : () => ({ options: [] })
                                  // }
                                  loadOptions={loadTrainingGoalCode}
                                  isDisabled={readOnlyTime}
                                  //value={trainingCode}
                                  value={
                                    trainingGoalCode?.label
                                      ? trainingGoalCode
                                      : null
                                  }
                                  // loadOptions={loadTrainingGoalCode}
                                  onChange={selected => {
                                    if (selected) {
                                      setTrainingGoalCode(selected)
                                    } else {
                                      setTrainingGoalCode({})
                                    }
                                  }}
                                  onInputChange={inputValue => {
                                    setTextGoal(inputValue)
                                    return inputValue
                                  }}
                                  placeholder='...'
                                  isClearable
                                  additional={{ page: 0 }}
                                  isSearchable
                                  styles={{
                                    control: provided => ({
                                      ...provided,
                                      fontSize: '10.666px'
                                    }),
                                    option: provided => ({
                                      ...provided,
                                      fontSize: '12px'
                                    })
                                  }}
                                />
                              </div>
                              <div className='col-12 col-xxl-3 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  نوع روش
                                </label>
                                <AsyncPaginate
                                  key={`methodTypeCode-type-${
                                    methodTypeCode?.value || 'empty'
                                  }-${filterdTrainingCode.length} - ${
                                    selectedCompanies?.length
                                  }`}
                                  loadOptions={loadTrainingMethodCode}
                                  isDisabled={readOnlyTime}
                                  value={
                                    methodTypeCode?.label
                                      ? methodTypeCode
                                      : null
                                  }
                                  onChange={selected => {
                                    if (selected) {
                                      setMethodTypeCode(selected)
                                    } else {
                                      setMethodTypeCode({})
                                    }
                                  }}
                                  onInputChange={inputValue => {
                                    setTextMethod(inputValue)
                                    return inputValue
                                  }}
                                  placeholder='...'
                                  isClearable
                                  additional={{ page: 0 }}
                                  isSearchable
                                  styles={{
                                    control: provided => ({
                                      ...provided,
                                      fontSize: '10.666px'
                                    }),
                                    option: provided => ({
                                      ...provided,
                                      fontSize: '12px'
                                    })
                                  }}
                                />
                              </div>
                              <div className='col-12 col-xxl-2 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  تعداد افراد شرکت کننده در دوره
                                </label>
                                <input
                                  style={{
                                    height: '36px',
                                    fontSize: '10.666px'
                                  }}
                                  // readOnly={readOnlyTime}
                                  disabled={unchangeable}
                                  className='form-control text-start'
                                  type='text'
                                  placeholder='0'
                                  value={numberOfPeopleInCourse || '0'}
                                  onFocus={handleFocus}
                                  onChange={e => {
                                    const onlyNums = e.target.value.replace(
                                      /[^0-9]/g,
                                      ''
                                    )
                                    setNumberOfPeopleInCourse(onlyNums)
                                  }}
                                />
                              </div>
                              <div className='col-12 col-xxl-2 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  قیمت برای هر نفر
                                </label>
                                <input
                                  style={{
                                    height: '36px',
                                    fontSize: '10.666px'
                                  }}
                                  // readOnly={readOnlyTime}
                                  disabled={unchangeable}
                                  className='form-control text-start'
                                  type='text'
                                  value={costPerPerson || '0'}
                                  onBlur={handleBlur01}
                                  onFocus={handleFocus}
                                  onChange={e => {
                                    const onlyNums = e.target.value.replace(
                                      /[^0-9.]/g,
                                      ''
                                    )
                                    setCostPerPerson(onlyNums)
                                    setSendCostPerPerson(onlyNums)
                                  }}
                                />
                              </div>
                              <div className='col-12 col-xxl-2 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  بها
                                </label>
                                <input
                                  style={{
                                    height: '36px',
                                    fontSize: '10.666px'
                                  }}
                                  disabled={unchangeable}
                                  // readOnly={readOnlyTime}
                                  className='form-control text-start'
                                  type='text'
                                  placeholder='0'
                                  value={cost || '0'}
                                  onBlur={handleBlur}
                                  onFocus={handleFocus}
                                  onChange={e => {
                                    const onlyNums = e.target.value.replace(
                                      /[^0-9.]/g,
                                      ''
                                    )
                                    setCost(onlyNums)
                                    setSendCost(onlyNums)
                                  }}
                                />
                              </div>
                              <div className='col-12 col-xxl-3 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  نوع گواهینامه
                                </label>
                                <AsyncPaginate
                                  key={`certificate-type-${
                                    certificateType?.value || 'empty'
                                  }-${filterdTrainingCode.length} - ${
                                    selectedCompanies?.length
                                  }`}
                                  loadOptions={loadCertificateType}
                                  isDisabled={readOnlyTime}
                                  // value={certificateType}
                                  value={
                                    certificateType?.label
                                      ? certificateType
                                      : null
                                  }
                                  // loadOptions={loadCertificateType}
                                  onChange={selected => {
                                    if (selected) {
                                      setCertificateType(selected)
                                    } else {
                                      setCertificateType({})
                                    }
                                  }}
                                  onInputChange={inputValue => {
                                    setTextCerti(inputValue)
                                    return inputValue
                                  }}
                                  placeholder='...'
                                  isClearable
                                  additional={{ page: 0 }}
                                  isSearchable
                                  styles={{
                                    control: provided => ({
                                      ...provided,
                                      fontSize: '10.666px'
                                    }),
                                    option: provided => ({
                                      ...provided,
                                      fontSize: '12px'
                                    })
                                  }}
                                />
                              </div>
                              <div className='col-12 col-xxl-2 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  وضعیت گواهینامه
                                </label>
                                {/* {organizerType.value == "IO" ? (
                                  <> */}
                                <AsyncPaginate
                                  // isDisabled={readOnlyTime}
                                  isDisabled={true}
                                  value={certificateStatus || ''}
                                  loadOptions={loadCertiStatusOptions}
                                  onChange={selected => {
                                    if (selected) {
                                      setCertificateStatus({
                                        value: selected.value,
                                        label: selected.label
                                      })
                                    } else {
                                      setCertificateStatus(null)
                                    }
                                  }}
                                  placeholder='انتخاب کنید'
                                  isClearable={true}
                                  styles={{
                                    control: provided => ({
                                      ...provided,
                                      fontSize: '10.666px'
                                    }),
                                    option: provided => ({
                                      ...provided,
                                      fontSize: '12px'
                                    })
                                  }}
                                />
                                {/* </>
                                ) : (
                                  <>
                                    <AsyncPaginate
                                      isDisabled={readOnlyTime}
                                      className=""
                                      value={certificateStatusOut}
                                      loadOptions={loadCertiStatusOutOptions}
                                      onChange={(selected) => {
                                        if (selected) {
                                          setCertificateStatusOut({
                                            value: selected.value,
                                            label: selected.label,
                                          });
                                        } else {
                                          setCertificateStatus(null);
                                        }
                                      }}
                                      placeholder="انتخاب کنید"
                                      isClearable={true}
                                      styles={{
                                        control: (provided) => ({
                                          ...provided,
                                          fontSize: "10.666px",
                                        }),
                                        option: (provided) => ({
                                          ...provided,
                                          fontSize: "12px",
                                        }),
                                      }}
                                    />
                                  </>
                                )} */}
                              </div>
                              <div className='d-flex flex-column col-12 col-xxl-2 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  تاريخ اعتبار گواهينامه
                                </label>
                                <DatePicker
                                  style={{
                                    height: '36px',
                                    fontSize: '11.666px'
                                  }}
                                  readOnly={unchangeable}
                                  // readOnly={readOnlyTime}
                                  calendar={persian}
                                  locale={persian_fa}
                                  // render={<InputIcon />}
                                  // animations={[size()]}
                                  name='dats'
                                  onChange={
                                    changeHandlerCertificateValidityDate
                                  }
                                  value={certificateValidityDate || ''}
                                  inputClass='form-control text-start '
                                  //highlightToday={false}
                                  onOpenPickNewDate={false}
                                ></DatePicker>
                              </div>
                              <div className='col-12 col-xxl-3 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  پيش شماره گواهينامه
                                </label>
                                <input
                                  style={{
                                    fontSize: '10.666px',
                                    height: '36px'
                                  }}
                                  // isDisabled={!ediatable}
                                  disabled={unchangeable}
                                  className='form-control text-start'
                                  type='text'
                                  value={prenumberOfCertificate || ''}
                                  onChange={e =>
                                    setPrenumberOfCertificate(e.target.value)
                                  }
                                />
                              </div>
                              <div className='col-12 col-xxl-2 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  آخرين شماره استفاده شده گواهينامه
                                </label>
                                <input
                                  style={{
                                    fontSize: '10.666px',
                                    height: '36px'
                                  }}
                                  // isDisabled={!ediatable}
                                  disabled={unchangeable}
                                  className='form-control text-start'
                                  type='text'
                                  placeholder='0'
                                  value={lastUsedNumOfCertificate || ''}
                                  onChange={e => {
                                    const onlyNums = e.target.value.replace(
                                      /[^0-9]/g,
                                      ''
                                    )
                                    setLastUsedNumOfCertificate(onlyNums)
                                  }}
                                />
                              </div>
                              <div className='col-12 col-xxl-2 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  ساعت دوره پیش بینی شده
                                </label>
                                <input
                                  style={{
                                    height: '36px',
                                    fontSize: '10.666px'
                                  }}
                                  // readOnly={readOnlyTime}
                                  disabled={unchangeable}
                                  className='form-control text-start'
                                  type='text'
                                  value={courseHours || '0'}
                                  onFocus={handleFocus}
                                  onChange={e => {
                                    const onlyNums = e.target.value.replace(
                                      /[^0-9.]/g,
                                      ''
                                    )
                                    setCourseHours(onlyNums)
                                  }}
                                />
                              </div>
                              {/* <div className="col-12 col-xxl-3 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3">
                                <label
                                  className="mb-2 form-label "
                                  style={{ fontSize: "10.666px" }}
                                >
                                  Certify Skill Alpha Char
                                </label>
                                <input
                                  style={{
                                    fontSize: "10.666px",
                                    height: "36px",
                                  }}
                                  // isDisabled={!ediatable}
                                  disabled={!ediatable}
                                  className="form-control text-start"
                                  type="text"
                                  value={certifySkillAlphaChar}
                                  onChange={(e) =>
                                    setCertifySkillAlphaChar(e.target.value)
                                  }
                                />
                              </div> 
                              <div className="col-12 col-xxl-3 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3">
                                <label
                                  className="mb-2 form-label "
                                  style={{ fontSize: "10.666px" }}
                                >
                                  Last Auto Certify Skill
                                </label>
                                <input
                                  style={{
                                    fontSize: "10.666px",
                                    height: "36px",
                                  }}
                                  // isDisabled={!ediatable}
                                  disabled={!ediatable}
                                  className="form-control text-start"
                                  type="text"
                                  placeholder="0"
                                  value={lastAutoCertifySkill}
                                  onChange={(e) => {
                                    const onlyNums = e.target.value.replace(
                                      /[^0-9]/g,
                                      ""
                                    );
                                    setLastAutoCertifySkill(onlyNums);
                                  }}
                                />
                              </div> */}
                              <div
                                className='col-12 col-xxl-6 col-xl-7 col-lg-7 col-md-9 size rtl mt-3 d-flex flex-row justify-content-start align-items-center'
                                style={{ height: '36px' }}
                              >
                                <div style={{ paddingTop: '10px' }}>
                                  {options.map(option => (
                                    <div
                                      readOnly={readOnlyTime}
                                      key={option.value}
                                      className='form-check mb-2 mx-2'
                                      style={{ display: 'inline-block' }}
                                    >
                                      <input
                                        className='form-check-input'
                                        type='checkbox'
                                        id={option.value}
                                        checked={selectedOptions[option.value]}
                                        onChange={() =>
                                          handleCheckboxChangeIn(option.value)
                                        }
                                        disabled={readOnlyTime}
                                      />
                                      <label
                                        className='form-check-label'
                                        style={{ fontSize: '11px' }}
                                        htmlFor={option.value}
                                      >
                                        {option.label}
                                      </label>
                                    </div>
                                  ))}
                                  {/* نمایش دو فیلد وقتی گزینه NeedCertificate فعال است */}
                                </div>
                                {selectedOptions.NeedCertificate && (
                                  <div className='d-flex gap-2 ms-2'>
                                    <div className='mb-2'>
                                      <label
                                        htmlFor='minimumScore'
                                        style={{ fontSize: '10.666px' }}
                                      >
                                        حداقل نمره
                                      </label>
                                      <input
                                        style={{
                                          width: '150px',
                                          height: '36px',
                                          fontSize: '10.666px'
                                        }}
                                        readOnly={readOnlyTime}
                                        type='text'
                                        id='minimumScore'
                                        value={minimumScore || '0'}
                                        onFocus={handleFocus}
                                        min={0}
                                        onChange={e => {
                                          const onlyNums =
                                            e.target.value.replace(
                                              /[^0-9-.]/g,
                                              ''
                                            )
                                          setMinimumScore(onlyNums)
                                        }}
                                        className='form-control'
                                      />
                                    </div>

                                    <div className='mb-2'>
                                      <label
                                        htmlFor='minimumAttendanceHours'
                                        style={{
                                          fontSize: '10.666px'
                                        }}
                                      >
                                        حداقل ساعت حضور
                                      </label>
                                      <input
                                        style={{
                                          width: '150px',
                                          height: '36px',
                                          fontSize: '10.666px'
                                        }}
                                        readOnly={readOnlyTime}
                                        type='text'
                                        id='minimumAttendanceHours'
                                        value={minimumAttendanceHours || '0'}
                                        min={0}
                                        onFocus={handleFocus}
                                        onChange={e => {
                                          const onlyNums =
                                            e.target.value.replace(
                                              /[^0-9.]/g,
                                              ''
                                            )
                                          setMinimumAttendanceHours(onlyNums)
                                        }}
                                        className='form-control'
                                      />
                                    </div>
                                  </div>
                                )}
                              </div>
                              <Divider className='mt-4' />
                              {displayFinished && (
                                <div className='d-flex gap-2 ms-2 mt-3'>
                                  <div className='mb-2'>
                                    <Tooltip
                                      componentsProps={{
                                        tooltip: {
                                          sx: {
                                            width: '350px',
                                            fontSize: '13.5px', // یا هر اندازه دلخواه
                                            padding: '10px 5px',
                                            textAlign: 'center'
                                          }
                                        }
                                      }}
                                      title='این قسمت بعد از اتمام دوره به صورت اتوماتیک پر خواهد شد.'
                                      arrow
                                    >
                                      <div>
                                        <label
                                          htmlFor='mainAttendanceHours'
                                          style={{ fontSize: '10.666px' }}
                                        >
                                          ساعت اصلی دوره برگزار شده
                                        </label>
                                        <input
                                          style={{
                                            width: '150px',
                                            height: '36px',
                                            fontSize: '10.666px'
                                          }}
                                          type='text'
                                          id='mainAttendanceHours'
                                          value={mainAttendanceHours || ''}
                                          min={0}
                                          onFocus={handleFocus}
                                          className='form-control mt-2'
                                          readOnly
                                          // isDisabled={true}
                                          disabled={true}
                                        />
                                      </div>
                                    </Tooltip>
                                  </div>
                                  <div className='d-flex align-items-center form-check mx-2'>
                                    <input
                                      key={`unchangeable-${
                                        unchangeable || 'empty'
                                      }`}
                                      className='form-check-input'
                                      type='checkbox'
                                      id='finishCheckbox'
                                      checked={unchangeable}
                                      onChange={() =>
                                        setConfirmDialogOpenfinish(true)
                                      }
                                      disabled={unchangeable}
                                    />
                                    <label
                                      className='form-check-label mx-2'
                                      style={{ fontSize: '10.666px' }}
                                      htmlFor='finishCheckbox'
                                    >
                                      اتمام دوره
                                    </label>
                                  </div>
                                </div>
                              )}
                              <Divider className='mt-2 mb-2' />
                              <div className='col-12 mt-3'>
                                <label className='mb-2'>
                                  پرسنل
                                  <CustomButton
                                    //   onClick={() => {}}
                                    onClick={handleOpenDialogPrerequisites}
                                    style={{
                                      outline: 'none',
                                      marginRight: '5px'
                                    }}
                                    // isDisabled={isINCourses}
                                    // disabled={isINCourses || unchangeable}
                                    disabled={unchangeable}
                                  >
                                    <FontAwesomeIcon
                                      icon={faSquarePlus}
                                      style={{ fontSize: '16px' }}
                                    />
                                  </CustomButton>
                                  {/* <Dialog
                                    // open={openDialogPrerequisites}
                                    open={false}
                                    onClose={handleCloseDialogPrerequisites}
                                    maxWidth='xs'
                                    fullWidth
                                    className='flex col-12'
                                    keepMounted
                                  >
                                    <DialogTitle sx={{ textAlign: 'center' }}>
                                      اطلاعات پرسنل
                                    </DialogTitle>
                                    <DialogContent>
                                      <div className='d-flex flex-column col-12 justify-content-center align-items-center pb-5'>
                                        <div className='col-11 col-xxl-10 col-xl-10 col-lg-10 col-md-10 size rtl mb-2'>
                                          <label
                                            className='mb-2 form-label '
                                            style={{ fontSize: '10.666px' }}
                                          >
                                            کد پرسنل
                                          </label>
                                          <AsyncPaginate
                                            isDisabled={editNamePerson}
                                            key={`personnelData-${
                                              personsData?.value || 'empty'
                                            }-${filterPersonsData.length}`}
                                            // isDisabled={readOnlyTime}
                                            menuPortalTarget={null}
                                            menuIsOpen={isMenuOpenPerson}
                                            onMenuOpen={() =>
                                              setIsMenuOpenPerson(true)
                                            }
                                            onMenuClose={() =>
                                              setIsMenuOpenPerson(false)
                                            }
                                            //key={filteredData.length}
                                            //value={preCodenum}
                                            value={
                                              personsData?.label
                                                ? personsData
                                                : null
                                            }
                                            isLoading={isDataLoading}
                                            styles={{
                                              menuList: provided => ({
                                                ...provided,
                                                maxHeight: '250px', // ارتفاع حداکثر منو
                                                overflowY: 'auto' // اگر آیتم زیاد شد اسکرول بیاد
                                              }),
                                              menu: provided => ({
                                                ...provided,
                                                zIndex: 9999 // اگه منو زیر المان‌ها میفته
                                              }),
                                              control: provided => ({
                                                ...provided,
                                                fontSize: '10.666px'
                                              }),
                                              option: provided => ({
                                                ...provided,
                                                fontSize: '12px'
                                              })
                                            }}
                                            loadOptions={loadTrainingPersonCode}
                                            onChange={selected => {
                                              if (selected) {
                                                setPersonsData(selected)
                                              } else {
                                                setPersonsData({})
                                              }
                                            }}
                                            onInputChange={inputValue => {
                                              setTextPerson(inputValue)
                                              return inputValue
                                            }}
                                            isClearable
                                            additional={{ page: 0 }}
                                            isSearchable
                                            placeholder='...'
                                          />
                                        </div>

                                        <div className='col-11 col-xxl-10 col-xl-10 col-lg-10 col-md-10 size rtl mb-2'>
                                          <label
                                            className='mb-2 form-label '
                                            style={{ fontSize: '10.666px' }}
                                          >
                                            نمره
                                          </label>
                                          <input
                                            style={{
                                              height: '36px',
                                              fontSize: '10.666px'
                                            }}
                                            readOnly={readOnlyScoreHour}
                                            className='form-control text-start'
                                            type='text'
                                            onFocus={handleFocus}
                                            value={score || '0'}
                                            onChange={e => {
                                              const val = e.target.value
                                              setScore(val === '' ? '0' : val)
                                            }}
                                          />
                                        </div>
                                        <div className='col-11 col-xxl-10 col-xl-10 col-lg-10 col-md-10 size rtl mb-2'>
                                          <label
                                            className='mb-2 form-label '
                                            style={{ fontSize: '10.666px' }}
                                          >
                                            ساعت حضور در کلاس
                                          </label>
                                          <input
                                            style={{
                                              height: '36px',
                                              fontSize: '10.666px'
                                            }}
                                            readOnly={readOnlyScoreHour}
                                            disabled={readOnlyScoreHour}
                                            className='form-control text-start'
                                            type='text'
                                            onFocus={handleFocus}
                                            value={hourInClass || '0'}
                                            onChange={e => {
                                              let onlyNums =
                                                e.target.value.replace(
                                                  /[^0-9.]/g,
                                                  ''
                                                )
                                              if (onlyNums === '') {
                                                onlyNums = '0'
                                              }
                                              setHourInClass(onlyNums)
                                            }}
                                          />
                                        </div>
                                        <div className='col-11 col-xxl-10 col-xl-10 col-lg-10 col-md-10 size rtl mb-2'>
                                          <label
                                            className='mb-2 form-label '
                                            style={{ fontSize: '10.666px' }}
                                          >
                                            تاريخ صدور گواهينامه
                                          </label>
                                          <br />
                                          <DatePicker
                                            style={{
                                              height: '36px',
                                              fontSize: '11.666px'
                                            }}
                                            calendar={persian}
                                            locale={persian_fa}
                                            // render={<InputIcon />}
                                            // animations={[size()]}
                                            name='dats'
                                            value={
                                              certificateIssuanceDate || ''
                                            }
                                            inputClass='form-control text-start '
                                            calendarPosition='top-right'
                                            onChange={
                                              changeHandlercertificateIssuanceDate
                                            }
                                            readOnly={
                                              organizerType &&
                                              organizerType.value === 'EO'
                                                ? false
                                                : true
                                            }
                                          ></DatePicker>
                                        </div>
                                        <div className='col-11 col-xxl-10 col-xl-10 col-lg-10 col-md-10 size rtl mb-2'>
                                          <label
                                            className='mb-2 form-label '
                                            style={{ fontSize: '10.666px' }}
                                          >
                                            شماره گواهينامه
                                          </label>
                                          <input
                                            style={{
                                              height: '36px',
                                              fontSize: '10.666px'
                                            }}
                                            className='form-control text-start'
                                            type='text'
                                            value={certificateNumber || ''}
                                            readOnly={
                                              organizerType &&
                                              organizerType.value === 'EO'
                                                ? false
                                                : true
                                            }
                                            onChange={e =>
                                              setCertificateNumber(
                                                e.target.value
                                              )
                                            }
                                          />
                                        </div> */}
                                  {/* <div className="col-11 col-xxl-10 col-xl-10 col-lg-10 col-md-10 size rtl mb-2">
                                        <label
                                          className="mb-2 form-label "
                                          style={{ fontSize: "10.666px" }}
                                        >
                                          تاريخ صدور گواهينامه مهارت
                                        </label>
                                        <br />
                                        <DatePicker
                                          style={{
                                            height: "36px",
                                            fontSize: "11.666px",
                                          }}
                                          calendar={persian}
                                          locale={persian_fa}
                                          // render={<InputIcon />}
                                          // animations={[size()]}
                                          name="dats"
                                          value={skillCertificateIssuanceDate}
                                          inputClass="form-control text-start "
                                          readOnly
                                        ></DatePicker>
                                      </div>
                                      <div className="col-11 col-xxl-10 col-xl-10 col-lg-10 col-md-10 size rtl mb-2">
                                        <label
                                          className="mb-2 form-label "
                                          style={{ fontSize: "10.666px" }}
                                        >
                                          شماره گواهينامه مهارت
                                        </label>
                                        <input
                                          style={{
                                            height: "36px",
                                            fontSize: "10.666px",
                                          }}
                                          className="form-control text-start"
                                          type="text"
                                          value={skillCertificateNumber}
                                          readOnly
                                        />
                                      </div> */}
                                  {/* </div>
                                    </DialogContent>
                                    <DialogActions>
                                      <Button
                                        onClick={handleSavePersonnel}
                                        color='primary'
                                        variant='contained'
                                        style={{
                                          fontSize: '12px',
                                          marginLeft: '8px'
                                        }}
                                      >
                                        تایید
                                      </Button>
                                      <Button
                                        onClick={handleCloseDialogPrerequisites}
                                        color='primary'
                                        style={{
                                          fontSize: '12px',
                                          background: 'rgb(255, 91, 92)',
                                          marginLeft: '5px',
                                          color: 'white'
                                        }}
                                      >
                                        بستن
                                      </Button>
                                    </DialogActions>
                                  </Dialog> */}
                                </label>

                                {/* <Accordion > */}
                                <Accordion defaultExpanded>
                                  <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls='panel1-content'
                                    id='panel1-header'
                                    sx={{
                                      backgroundColor: '#ccc2ea',
                                      borderRadius: '5px'
                                    }}
                                  >
                                    <Typography
                                      component='span'
                                      style={{
                                        fontSize: '12px',
                                        textIndent: '35px'
                                      }}
                                    ></Typography>
                                    <Typography
                                      component='span'
                                      className='col-2 col-lg-2 col-md-1  col-sm-2'
                                      style={{
                                        fontSize: '12px',
                                        textIndent: '48px'
                                      }}
                                    >
                                      نام پرسنلی
                                    </Typography>
                                    <Typography
                                      component='span'
                                      className='col-1 col-lg-1 col-md-1 col-sm-1'
                                      style={{
                                        fontSize: '12px',
                                        textIndent: '50px'
                                      }}
                                    >
                                      نمره
                                    </Typography>
                                    <Typography
                                      component='span'
                                      className='col-3 col-md-3 col-lg-2 col-sm-3'
                                      style={{
                                        fontSize: '12px',
                                        textIndent: '35px'
                                      }}
                                    >
                                      ساعت حضور در کلاس
                                    </Typography>
                                    <Typography
                                      component='span'
                                      className='col-3 col-md-3 col-lg-2 col-sm-3'
                                      style={{
                                        fontSize: '12px',
                                        textIndent: '35px'
                                      }}
                                    >
                                      تاريخ صدور گواهينامه
                                    </Typography>
                                    <Typography
                                      component='span'
                                      className='col-3 col-md-3 col-lg-2 col-sm-3'
                                      style={{
                                        fontSize: '12px',
                                        textIndent: '35px'
                                      }}
                                    >
                                      شماره گواهينامه
                                    </Typography>
                                    {/* <Typography
                                    component="span"
                                    className="col-3 col-md-3 col-lg-2 col-sm-3"
                                    style={{
                                      fontSize: "12px",
                                      textIndent: "35px",
                                    }}
                                  >
                                    تاريخ صدور گواهينامه مهارت
                                  </Typography>
                                  <Typography
                                    component="span"
                                    className="col-3 col-md-3 col-lg-2 col-sm-3"
                                    style={{ fontSize: "12px" }}
                                  >
                                    شماره گواهينامه مهارت
                                  </Typography> */}
                                  </AccordionSummary>
                                  <AccordionDetails className='col-12 d-flex flex-column'>
                                    {Array.isArray(personnelToRender) &&
                                    personnelToRender.length === 0 ? (
                                      <Typography style={{ fontSize: '12px' }}>
                                        {openINRow && (
                                          <div
                                            className='d-flex col-12'
                                            style={{
                                              fontSize: '12px',
                                              marginBottom: '8px',
                                              borderBottom: '1px solid gray'
                                            }}
                                          >
                                            <Typography
                                              component='span'
                                              sx={{
                                                width: '35px'
                                              }}
                                            ></Typography>
                                            <Typography
                                              component='span'
                                              className='col-2'
                                            >
                                              <AsyncPaginate
                                                className='col-12'
                                                isDisabled={editNamePerson}
                                                key={`personnelData-${
                                                  personsData?.value || 'empty'
                                                }-${filterPersonsData.length}`}
                                                // isDisabled={readOnlyTime}
                                                menuPortalTarget={null}
                                                menuIsOpen={isMenuOpenPerson}
                                                onMenuOpen={() =>
                                                  setIsMenuOpenPerson(true)
                                                }
                                                onMenuClose={() =>
                                                  setIsMenuOpenPerson(false)
                                                }
                                                //key={filteredData.length}
                                                //value={preCodenum}
                                                value={
                                                  personsData?.label
                                                    ? personsData
                                                    : null
                                                }
                                                isLoading={isDataLoading}
                                                styles={{
                                                  menuList: provided => ({
                                                    ...provided,
                                                    maxHeight: '250px', // ارتفاع حداکثر منو
                                                    overflowY: 'auto' // اگر آیتم زیاد شد اسکرول بیاد
                                                  }),
                                                  menu: provided => ({
                                                    ...provided,
                                                    zIndex: 9999 // اگه منو زیر المان‌ها میفته
                                                  }),
                                                  control: provided => ({
                                                    ...provided,
                                                    fontSize: '10.666px'
                                                  }),
                                                  option: provided => ({
                                                    ...provided,
                                                    fontSize: '12px'
                                                  })
                                                }}
                                                loadOptions={
                                                  loadTrainingPersonCode
                                                }
                                                getOptionLabel={e => (
                                                  <div
                                                    style={{
                                                      display: 'flex',
                                                      justifyContent:
                                                        'space-between',
                                                      width: '100%',
                                                      alignItems: 'center'
                                                    }}
                                                  >
                                                    <div
                                                      style={{
                                                        textAlign: 'right',
                                                        flex: '3'
                                                      }}
                                                    >
                                                      {e.label}
                                                    </div>
                                                    <div
                                                      style={{
                                                        textAlign: 'right',
                                                        flex: '2'
                                                      }}
                                                    >
                                                      {e.value}
                                                    </div>
                                                  </div>
                                                )}
                                                onChange={selected => {
                                                  if (selected) {
                                                    setPersonsData(selected)
                                                  } else {
                                                    setPersonsData({})
                                                  }
                                                }}
                                                onInputChange={inputValue => {
                                                  setTextPerson(inputValue)
                                                  return inputValue
                                                }}
                                                isClearable
                                                additional={{
                                                  page: 0
                                                }}
                                                isSearchable
                                                placeholder='...'
                                              />
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-1'
                                              sx={
                                                {
                                                  // border:
                                                  //   '2px solid red'
                                                }
                                              }
                                            >
                                              <input
                                                style={{
                                                  width: '60px',
                                                  height: '36px',
                                                  fontSize: '10.666px',
                                                  position: 'relative',
                                                  right: '5px'
                                                }}
                                                readOnly={readOnlyScoreHour}
                                                className='d-flex form-control text-start'
                                                type='text'
                                                onFocus={handleFocus}
                                                value={score || '0'}
                                                onChange={e => {
                                                  const val = e.target.value
                                                  setScore(
                                                    val === '' ? '0' : val
                                                  )
                                                }}
                                              />
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-1'
                                              sx={
                                                {
                                                  // border:
                                                  //   '2px solid red'
                                                }
                                              }
                                            >
                                              <input
                                                style={{
                                                  width: '60px',
                                                  height: '36px',
                                                  fontSize: '10.666px'
                                                }}
                                                readOnly={readOnlyScoreHour}
                                                disabled={readOnlyScoreHour}
                                                className='form-control text-start'
                                                type='text'
                                                onFocus={handleFocus}
                                                value={hourInClass || '0'}
                                                onChange={e => {
                                                  let onlyNums =
                                                    e.target.value.replace(
                                                      /[^0-9.]/g,
                                                      ''
                                                    )
                                                  if (onlyNums === '') {
                                                    onlyNums = '0'
                                                  }
                                                  setHourInClass(onlyNums)
                                                }}
                                              />
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-2 text-end'
                                              sx={{
                                                // border:
                                                //   '2px solid red',
                                                width: '330px'
                                              }}
                                            >
                                              <DatePicker
                                                className='col-1'
                                                style={{
                                                  width: '220px',
                                                  height: '36px',
                                                  fontSize: '11.666px'
                                                }}
                                                calendar={persian}
                                                locale={persian_fa}
                                                // render={<InputIcon />}
                                                // animations={[size()]}
                                                name='dats'
                                                value={
                                                  certificateIssuanceDate || ''
                                                }
                                                inputClass='form-control text-start '
                                                calendarPosition='top-right'
                                                onChange={
                                                  changeHandlercertificateIssuanceDate
                                                }
                                                readOnly={
                                                  organizerType &&
                                                  organizerType.value === 'EO'
                                                    ? false
                                                    : true
                                                }
                                              ></DatePicker>
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-2 d-flex justify-content-center'
                                              sx={
                                                {
                                                  // border:
                                                  //   '2px solid red',
                                                }
                                              }
                                            >
                                              <input
                                                style={{
                                                  width: '180px',
                                                  height: '36px',
                                                  fontSize: '10.666px'
                                                }}
                                                className='form-control'
                                                type='text'
                                                value={certificateNumber || ''}
                                                readOnly={
                                                  organizerType &&
                                                  organizerType.value === 'EO'
                                                    ? false
                                                    : true
                                                }
                                                onChange={e =>
                                                  setCertificateNumber(
                                                    e.target.value
                                                  )
                                                }
                                              />
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-1'
                                              sx={{ textAlign: 'center' }}
                                            >
                                              <button
                                                className='btn btn-sm btn-success col-7 mb-2'
                                                onClick={handleSavePersonnel}
                                              >
                                                <FontAwesomeIcon
                                                  icon={faCheck}
                                                  style={{
                                                    fontSize: '20px',
                                                    color: 'white'
                                                  }}
                                                />
                                              </button>
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-1'
                                            >
                                              <button
                                                className='btn btn-sm btn-secondary col-7 mb-2'
                                                onClick={
                                                  handleCloseDialogPrerequisites
                                                }
                                              >
                                                <FontAwesomeIcon
                                                  icon={faXmark}
                                                  style={{
                                                    fontSize: '20px',
                                                    color: 'white'
                                                  }}
                                                />
                                              </button>
                                            </Typography>
                                          </div>
                                        )}
                                      </Typography>
                                    ) : (
                                      <>
                                        {/* {Array.isArray(personnelToRender) &&
  personnelToRender
    .filter(person => person.changesField !== 'd') // این خط اضافه شده
    .map((person, idx) => ( */}
                                        {Array.isArray(personnelToRender) &&
                                          personnelToRender.map(
                                            (person, idx) => {
                                              if (
                                                !person ||
                                                person.changesField === 'd'
                                              ) {
                                                return null // اصلاً این آیتم رندر نمیشه
                                              }
                                              const isEditing =
                                                editIndexFapen === idx
                                              // <>
                                              return (
                                                <>
                                                  <div
                                                    key={idx}
                                                    className='d-flex col-12'
                                                    style={{
                                                      fontSize: '12px',
                                                      marginBottom: '8px',
                                                      borderBottom:
                                                        '1px solid gray',
                                                      display:
                                                        person.changesField ==
                                                        'd'
                                                          ? 'none'
                                                          : 'flex'
                                                    }}
                                                  >
                                                    <FontAwesomeIcon
                                                      icon={faPen}
                                                      onClick={() => {
                                                        if (unchangeable) {
                                                          showToast(
                                                            'warn',
                                                            'شما اتمام دوره را ثبت کرده اید و فقط میتوانید جزئیات را مشاهده کنید.'
                                                          )
                                                        } else {
                                                          handleEditPersons(idx)
                                                          // handleEditPersons(
                                                          //   person,
                                                          //   idx
                                                          // )
                                                          setEditIndexFapen(idx)
                                                        }
                                                      }}
                                                      style={{
                                                        fontSize: '17px',
                                                        color:
                                                          'rgb(177 94 255)',
                                                        cursor: 'pointer',
                                                        transition:
                                                          'all 500ms linear',
                                                        visibility: unchangeable
                                                          ? 'hidden'
                                                          : 'visible'
                                                      }}
                                                      className='iconHover'
                                                    />
                                                    <FontAwesomeIcon
                                                      icon={faTrashCan}
                                                      onClick={() => {
                                                        if (unchangeable) {
                                                          showToast(
                                                            'warn',
                                                            'شما اتمام دوره را ثبت کرده اید و فقط میتوانید جزئیات را مشاهده کنید.'
                                                          )
                                                        }
                                                        // else if (isINCourses) {
                                                        //   toast.warning(
                                                        //     <div
                                                        //       style={{
                                                        //         textAlign: "right",
                                                        //         direction: "rtl",
                                                        //       }}
                                                        //     >
                                                        //       دوره شروع شده است و امکان حذف
                                                        //       پرسنل وجود ندارد.
                                                        //     </div>,
                                                        //     {
                                                        //       className: "toast-message",
                                                        //     }
                                                        //   );
                                                        // }
                                                        else {
                                                          handleDeletePrersons(
                                                            idx
                                                          )
                                                        }
                                                      }}
                                                      style={{
                                                        fontSize: '17px',
                                                        color: 'rgb(244 0 255)',
                                                        cursor: 'pointer',
                                                        transition:
                                                          'all 500ms linear',
                                                        visibility: unchangeable
                                                          ? 'hidden'
                                                          : 'visible',
                                                        marginRight: '5px'
                                                      }}
                                                      className='iconHover'
                                                    />
                                                    {/* اگر در حالت ویرایش باشیم، ورودی‌ها نشون داده می‌شن */}
                                                    {isEditing ? (
                                                      <>
                                                        <Typography
                                                          component='span'
                                                          className='col-2'
                                                          sx={
                                                            {
                                                              // border:
                                                              //   '2px solid red'
                                                            }
                                                          }
                                                        >
                                                          <AsyncPaginate
                                                            className='col-12'
                                                            isDisabled={
                                                              editNamePerson
                                                            }
                                                            key={`personnelData-${
                                                              personsData?.value ||
                                                              'empty'
                                                            }-${
                                                              filterPersonsData.length
                                                            }`}
                                                            // isDisabled={readOnlyTime}
                                                            menuPortalTarget={
                                                              null
                                                            }
                                                            menuIsOpen={
                                                              isMenuOpenPerson
                                                            }
                                                            onMenuOpen={() =>
                                                              setIsMenuOpenPerson(
                                                                true
                                                              )
                                                            }
                                                            onMenuClose={() =>
                                                              setIsMenuOpenPerson(
                                                                false
                                                              )
                                                            }
                                                            //key={filteredData.length}
                                                            //value={preCodenum}
                                                            value={
                                                              personsData?.label
                                                                ? personsData
                                                                : null
                                                            }
                                                            isLoading={
                                                              isDataLoading
                                                            }
                                                            styles={{
                                                              menuList:
                                                                provided => ({
                                                                  ...provided,
                                                                  maxHeight:
                                                                    '250px', // ارتفاع حداکثر منو
                                                                  overflowY:
                                                                    'auto' // اگر آیتم زیاد شد اسکرول بیاد
                                                                }),
                                                              menu: provided => ({
                                                                ...provided,
                                                                zIndex: 9999 // اگه منو زیر المان‌ها میفته
                                                              }),
                                                              control:
                                                                provided => ({
                                                                  ...provided,
                                                                  fontSize:
                                                                    '10.666px'
                                                                }),
                                                              option:
                                                                provided => ({
                                                                  ...provided,
                                                                  fontSize:
                                                                    '12px'
                                                                })
                                                            }}
                                                            loadOptions={
                                                              loadTrainingPersonCode
                                                            }
                                                            getOptionLabel={e => (
                                                              <div
                                                                style={{
                                                                  display:
                                                                    'flex',
                                                                  justifyContent:
                                                                    'space-between',
                                                                  width: '100%',
                                                                  alignItems:
                                                                    'center'
                                                                }}
                                                              >
                                                                <div
                                                                  style={{
                                                                    textAlign:
                                                                      'right',
                                                                    flex: '3'
                                                                  }}
                                                                >
                                                                  {e.label}
                                                                </div>
                                                                <div
                                                                  style={{
                                                                    textAlign:
                                                                      'right',
                                                                    flex: '2'
                                                                  }}
                                                                >
                                                                  {e.value}
                                                                </div>
                                                              </div>
                                                            )}
                                                            onChange={selected => {
                                                              if (selected) {
                                                                setPersonsData(
                                                                  selected
                                                                )
                                                              } else {
                                                                setPersonsData(
                                                                  {}
                                                                )
                                                              }
                                                            }}
                                                            onInputChange={inputValue => {
                                                              setTextPerson(
                                                                inputValue
                                                              )
                                                              return inputValue
                                                            }}
                                                            isClearable
                                                            additional={{
                                                              page: 0
                                                            }}
                                                            isSearchable
                                                            placeholder='...'
                                                          />
                                                        </Typography>
                                                        <Typography
                                                          component='span'
                                                          className='col-1'
                                                          sx={
                                                            {
                                                              // border:
                                                              //   '2px solid red'
                                                            }
                                                          }
                                                        >
                                                          <input
                                                            style={{
                                                              width: '60px',
                                                              height: '36px',
                                                              fontSize:
                                                                '10.666px',
                                                              position:
                                                                'relative',
                                                              right: '5px'
                                                            }}
                                                            readOnly={
                                                              readOnlyScoreHour
                                                            }
                                                            className='d-flex form-control text-start'
                                                            type='text'
                                                            onFocus={
                                                              handleFocus
                                                            }
                                                            value={score || '0'}
                                                            onChange={e => {
                                                              const val =
                                                                e.target.value
                                                              setScore(
                                                                val === ''
                                                                  ? '0'
                                                                  : val
                                                              )
                                                            }}
                                                          />
                                                        </Typography>
                                                        <Typography
                                                          component='span'
                                                          className='col-1'
                                                          sx={
                                                            {
                                                              // border:
                                                              //   '2px solid red'
                                                            }
                                                          }
                                                        >
                                                          <input
                                                            style={{
                                                              width: '60px',
                                                              height: '36px',
                                                              fontSize:
                                                                '10.666px'
                                                            }}
                                                            readOnly={
                                                              readOnlyScoreHour
                                                            }
                                                            disabled={
                                                              readOnlyScoreHour
                                                            }
                                                            className='form-control text-start'
                                                            type='text'
                                                            onFocus={
                                                              handleFocus
                                                            }
                                                            value={
                                                              hourInClass || '0'
                                                            }
                                                            onChange={e => {
                                                              let onlyNums =
                                                                e.target.value.replace(
                                                                  /[^0-9.]/g,
                                                                  ''
                                                                )
                                                              if (
                                                                onlyNums === ''
                                                              ) {
                                                                onlyNums = '0'
                                                              }
                                                              setHourInClass(
                                                                onlyNums
                                                              )
                                                            }}
                                                          />
                                                        </Typography>
                                                        <Typography
                                                          component='span'
                                                          className='col-2 text-end'
                                                          sx={{
                                                            // border:
                                                            //   '2px solid red',
                                                            width: '330px'
                                                          }}
                                                        >
                                                          <DatePicker
                                                            className='col-1'
                                                            style={{
                                                              width: '220px',
                                                              height: '36px',
                                                              fontSize:
                                                                '11.666px'
                                                            }}
                                                            calendar={persian}
                                                            locale={persian_fa}
                                                            // render={<InputIcon />}
                                                            // animations={[size()]}
                                                            name='dats'
                                                            value={
                                                              certificateIssuanceDate ||
                                                              ''
                                                            }
                                                            inputClass='form-control text-start '
                                                            calendarPosition='top-right'
                                                            onChange={
                                                              changeHandlercertificateIssuanceDate
                                                            }
                                                            readOnly={
                                                              organizerType &&
                                                              organizerType.value ===
                                                                'EO'
                                                                ? false
                                                                : true
                                                            }
                                                          ></DatePicker>
                                                        </Typography>
                                                        <Typography
                                                          component='span'
                                                          className='col-2 d-flex justify-content-center'
                                                          sx={
                                                            {
                                                              // border:
                                                              //   '2px solid red',
                                                            }
                                                          }
                                                        >
                                                          <input
                                                            style={{
                                                              width: '180px',
                                                              height: '36px',
                                                              fontSize:
                                                                '10.666px'
                                                            }}
                                                            className='form-control'
                                                            type='text'
                                                            value={
                                                              certificateNumber ||
                                                              ''
                                                            }
                                                            readOnly={
                                                              organizerType &&
                                                              organizerType.value ===
                                                                'EO'
                                                                ? false
                                                                : true
                                                            }
                                                            onChange={e =>
                                                              setCertificateNumber(
                                                                e.target.value
                                                              )
                                                            }
                                                          />
                                                        </Typography>
                                                        <Typography
                                                          component='span'
                                                          className='col-1'
                                                          sx={{
                                                            textAlign: 'center'
                                                          }}
                                                        >
                                                          <button
                                                            className='btn btn-sm btn-success col-7 mb-2'
                                                            onClick={
                                                              handleSavePersonnel
                                                            }
                                                          >
                                                            <FontAwesomeIcon
                                                              icon={faCheck}
                                                              style={{
                                                                fontSize:
                                                                  '20px',
                                                                color: 'white'
                                                              }}
                                                            />
                                                          </button>
                                                        </Typography>
                                                        <Typography
                                                          component='span'
                                                          className='col-1'
                                                        >
                                                          <button
                                                            className='btn btn-sm btn-secondary col-7 mb-2'
                                                            onClick={
                                                              handleCloseDialogPrerequisites
                                                            }
                                                          >
                                                            <FontAwesomeIcon
                                                              icon={faXmark}
                                                              style={{
                                                                fontSize:
                                                                  '20px',
                                                                color: 'white'
                                                              }}
                                                            />
                                                          </button>
                                                        </Typography>
                                                      </>
                                                    ) : (
                                                      <>
                                                        <Typography
                                                          component='span'
                                                          className='col-2'
                                                          sx={{
                                                            textIndent: '8px'
                                                          }}
                                                        >
                                                          {person.personLabel}
                                                        </Typography>
                                                        <Typography
                                                          component='span'
                                                          className='col-1'
                                                          sx={{
                                                            textIndent: '10px'
                                                          }}
                                                        >
                                                          {person.score}
                                                        </Typography>
                                                        <Typography
                                                          component='span'
                                                          className='col-2'
                                                        >
                                                          {person.hourInClass}
                                                        </Typography>
                                                        <Typography
                                                          component='span'
                                                          className='col-2'
                                                        >
                                                          {
                                                            person.certificateIssuanceDateFA
                                                          }
                                                        </Typography>
                                                        <Typography
                                                          component='span'
                                                          className='col-2'
                                                        >
                                                          {
                                                            person.certificateNumber
                                                          }
                                                        </Typography>
                                                        <Typography
                                                          component='span'
                                                          className='col-2'
                                                        >
                                                          {
                                                            person.skillCertificateIssuanceDate
                                                          }
                                                        </Typography>
                                                        <Typography
                                                          component='span'
                                                          className='col-2'
                                                        >
                                                          {
                                                            person.skillCertificateNumber
                                                          }
                                                        </Typography>
                                                      </>
                                                    )}
                                                  </div>
                                                </>
                                              )
                                              // </>
                                            }
                                          )}
                                        {openINRow && (
                                          <div
                                            className='d-flex col-12'
                                            style={{
                                              fontSize: '12px',
                                              marginBottom: '8px',
                                              borderBottom: '1px solid gray'
                                            }}
                                          >
                                            <Typography
                                              component='span'
                                              sx={{
                                                width: '35px'
                                              }}
                                            ></Typography>
                                            <Typography
                                              component='span'
                                              className='col-2'
                                            >
                                              <AsyncPaginate
                                                className='col-12'
                                                isDisabled={editNamePerson}
                                                key={`personnelData-${
                                                  personsData?.value || 'empty'
                                                }-${filterPersonsData.length}`}
                                                // isDisabled={readOnlyTime}
                                                menuPortalTarget={null}
                                                menuIsOpen={isMenuOpenPerson}
                                                onMenuOpen={() =>
                                                  setIsMenuOpenPerson(true)
                                                }
                                                onMenuClose={() =>
                                                  setIsMenuOpenPerson(false)
                                                }
                                                //key={filteredData.length}
                                                //value={preCodenum}
                                                value={
                                                  personsData?.label
                                                    ? personsData
                                                    : null
                                                }
                                                isLoading={isDataLoading}
                                                styles={{
                                                  menuList: provided => ({
                                                    ...provided,
                                                    maxHeight: '250px', // ارتفاع حداکثر منو
                                                    overflowY: 'auto' // اگر آیتم زیاد شد اسکرول بیاد
                                                  }),
                                                  menu: provided => ({
                                                    ...provided,
                                                    zIndex: 9999 // اگه منو زیر المان‌ها میفته
                                                  }),
                                                  control: provided => ({
                                                    ...provided,
                                                    fontSize: '10.666px'
                                                  }),
                                                  option: provided => ({
                                                    ...provided,
                                                    fontSize: '12px'
                                                  })
                                                }}
                                                loadOptions={
                                                  loadTrainingPersonCode
                                                }
                                                getOptionLabel={e => (
                                                  <div
                                                    style={{
                                                      display: 'flex',
                                                      justifyContent:
                                                        'space-between',
                                                      width: '100%',
                                                      alignItems: 'center'
                                                    }}
                                                  >
                                                    <div
                                                      style={{
                                                        textAlign: 'right',
                                                        flex: '3'
                                                      }}
                                                    >
                                                      {e.label}
                                                    </div>
                                                    <div
                                                      style={{
                                                        textAlign: 'right',
                                                        flex: '2'
                                                      }}
                                                    >
                                                      {e.value}
                                                    </div>
                                                  </div>
                                                )}
                                                onChange={selected => {
                                                  if (selected) {
                                                    setPersonsData(selected)
                                                  } else {
                                                    setPersonsData({})
                                                  }
                                                }}
                                                onInputChange={inputValue => {
                                                  setTextPerson(inputValue)
                                                  return inputValue
                                                }}
                                                isClearable
                                                additional={{
                                                  page: 0
                                                }}
                                                isSearchable
                                                placeholder='...'
                                              />
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-1'
                                              sx={
                                                {
                                                  // border:
                                                  //   '2px solid red'
                                                }
                                              }
                                            >
                                              <input
                                                style={{
                                                  width: '60px',
                                                  height: '36px',
                                                  fontSize: '10.666px',
                                                  position: 'relative',
                                                  right: '5px'
                                                }}
                                                readOnly={readOnlyScoreHour}
                                                className='d-flex form-control text-start'
                                                type='text'
                                                onFocus={handleFocus}
                                                value={score || '0'}
                                                onChange={e => {
                                                  const val = e.target.value
                                                  setScore(
                                                    val === '' ? '0' : val
                                                  )
                                                }}
                                              />
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-1'
                                              sx={
                                                {
                                                  // border:
                                                  //   '2px solid red'
                                                }
                                              }
                                            >
                                              <input
                                                style={{
                                                  width: '60px',
                                                  height: '36px',
                                                  fontSize: '10.666px'
                                                }}
                                                readOnly={readOnlyScoreHour}
                                                disabled={readOnlyScoreHour}
                                                className='form-control text-start'
                                                type='text'
                                                onFocus={handleFocus}
                                                value={hourInClass || '0'}
                                                onChange={e => {
                                                  let onlyNums =
                                                    e.target.value.replace(
                                                      /[^0-9.]/g,
                                                      ''
                                                    )
                                                  if (onlyNums === '') {
                                                    onlyNums = '0'
                                                  }
                                                  setHourInClass(onlyNums)
                                                }}
                                              />
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-2 text-end'
                                              sx={{
                                                // border:
                                                //   '2px solid red',
                                                width: '330px'
                                              }}
                                            >
                                              <DatePicker
                                                className='col-1'
                                                style={{
                                                  width: '220px',
                                                  height: '36px',
                                                  fontSize: '11.666px'
                                                }}
                                                calendar={persian}
                                                locale={persian_fa}
                                                // render={<InputIcon />}
                                                // animations={[size()]}
                                                name='dats'
                                                value={
                                                  certificateIssuanceDate || ''
                                                }
                                                inputClass='form-control text-start '
                                                calendarPosition='top-right'
                                                onChange={
                                                  changeHandlercertificateIssuanceDate
                                                }
                                                readOnly={
                                                  organizerType &&
                                                  organizerType.value === 'EO'
                                                    ? false
                                                    : true
                                                }
                                              ></DatePicker>
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-2 d-flex justify-content-center'
                                              sx={
                                                {
                                                  // border:
                                                  //   '2px solid red',
                                                }
                                              }
                                            >
                                              <input
                                                style={{
                                                  width: '180px',
                                                  height: '36px',
                                                  fontSize: '10.666px'
                                                }}
                                                className='form-control'
                                                type='text'
                                                value={certificateNumber || ''}
                                                readOnly={
                                                  organizerType &&
                                                  organizerType.value === 'EO'
                                                    ? false
                                                    : true
                                                }
                                                onChange={e =>
                                                  setCertificateNumber(
                                                    e.target.value
                                                  )
                                                }
                                              />
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-1'
                                              sx={{ textAlign: 'center' }}
                                            >
                                              <button
                                                className='btn btn-sm btn-success col-7 mb-2'
                                                onClick={handleSavePersonnel}
                                              >
                                                <FontAwesomeIcon
                                                  icon={faCheck}
                                                  style={{
                                                    fontSize: '20px',
                                                    color: 'white'
                                                  }}
                                                />
                                              </button>
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-1'
                                            >
                                              <button
                                                className='btn btn-sm btn-secondary col-7 mb-2'
                                                onClick={
                                                  handleCloseDialogPrerequisites
                                                }
                                              >
                                                <FontAwesomeIcon
                                                  icon={faXmark}
                                                  style={{
                                                    fontSize: '20px',
                                                    color: 'white'
                                                  }}
                                                />
                                              </button>
                                            </Typography>
                                          </div>
                                        )}
                                        <div className='col-12 col-lg-12 col-md-12 col-sm-12 d-flex justify-content-center mt-4'>
                                          <Stack spacing={2}>
                                            <Pagination
                                              count={ToltalPage}
                                              page={PageNum}
                                              onChange={(event, value) =>
                                                setPageNum(value)
                                              }
                                              showFirstButton
                                              showLastButton
                                            />
                                          </Stack>
                                        </div>
                                      </>
                                    )}
                                  </AccordionDetails>

                                  <Divider orientation='vertical' flexItem />

                                  {/* teachers */}
                                </Accordion>
                                <label className='mb-2 mt-4'>
                                  مدرسین
                                  <CustomButton
                                    //   onClick={() => {}}
                                    onClick={handleOpenDialogTeachers}
                                    style={{
                                      outline: 'none',
                                      marginRight: '5px'
                                    }}
                                    disabled={unchangeable}
                                  >
                                    <FontAwesomeIcon
                                      icon={faSquarePlus}
                                      style={{ fontSize: '16px' }}
                                    />
                                  </CustomButton>
                                  {/* <Dialog
                                    open={false}
                                    onClose={handleCloseDialogTeachers}
                                    maxWidth='xs'
                                    fullWidth
                                    className='flex col-12'
                                    keepMounted
                                  >
                                    <DialogTitle sx={{ textAlign: 'center' }}>
                                      اطلاعات مدرس
                                    </DialogTitle>
                                    <DialogContent>
                                      <div className='d-flex flex-column col-12 justify-content-center align-items-center pb-5'>
                                        <div className='col-11 col-xxl-10 col-xl-10 col-lg-10 col-md-10 size rtl mb-2'>
                                          <label
                                            className='mb-2 form-label '
                                            style={{ fontSize: '10.666px' }}
                                          >
                                            کد مدرس
                                          </label>
                                          <AsyncPaginate
                                            isDisabled={editNameTea}
                                            menuPortalTarget={null}
                                            //loadOptions={loadPreCode}
                                            key={`teacherData-${
                                              teachersData?.value || 'empty'
                                            }-${filterTeachersData.length}`}
                                            //key={filteredData.length}
                                            value={
                                              teachersData?.label
                                                ? teachersData
                                                : null
                                            }
                                            menuIsOpen={isMenuOpenTeacher}
                                            onMenuOpen={() =>
                                              setIsMenuOpenTeacher(true)
                                            }
                                            onMenuClose={() =>
                                              setIsMenuOpenTeacher(false)
                                            }
                                            isLoading={isDataLoadingTea}
                                            styles={{
                                              menuList: provided => ({
                                                ...provided,
                                                maxHeight: '250px', // ارتفاع حداکثر منو
                                                overflowY: 'auto' // اگر آیتم زیاد شد اسکرول بیاد
                                              }),
                                              menu: provided => ({
                                                ...provided,
                                                zIndex: 9999 // اگه منو زیر المان‌ها میفته
                                              }),
                                              control: provided => ({
                                                ...provided,
                                                fontSize: '10.666px'
                                              }),
                                              option: provided => ({
                                                ...provided,
                                                fontSize: '12px'
                                              })
                                            }}
                                            loadOptions={
                                              loadTrainingTeachersCode
                                            }
                                            onChange={selected => {
                                              if (selected) {
                                                setTeachersData(selected)
                                              } else {
                                                setTeachersData({})
                                              }
                                            }}
                                            onInputChange={inputValue => {
                                              setTextTeach(inputValue)
                                              return inputValue
                                            }}
                                            isClearable
                                            additional={{ page: 0 }}
                                            isSearchable
                                            placeholder='...'
                                          />
                                        </div>

                                        <div className='col-11 col-xxl-10 col-xl-10 col-lg-10 col-md-10 size rtl'>
                                          <label
                                            className='mb-2 form-label '
                                            style={{ fontSize: '10.666px' }}
                                          >
                                            شرح
                                          </label>
                                          <textarea
                                            // readOnly={readOnlyTime}
                                            className='form-control col-xxl-4 col-xl-12 col-md-12 size rtl'
                                            placeholder='شرح'
                                            style={{
                                              resize: 'none',
                                              padding: '5px',
                                              fontSize: '10.666px',
                                              height: '170px'
                                            }}
                                            value={textareaTeachers || ''}
                                            onChange={e =>
                                              setTextareaTeachers(
                                                e.target.value
                                              )
                                            }
                                          ></textarea>
                                        </div>
                                      </div>
                                    </DialogContent>
                                    <DialogActions>
                                      <Button
                                        onClick={handleSaveTeachers}
                                        color='primary'
                                        variant='contained'
                                        style={{
                                          fontSize: '12px',
                                          marginLeft: '8px'
                                        }}
                                      >
                                        تایید
                                      </Button>
                                      <Button
                                        onClick={handleCloseDialogTeachers}
                                        color='primary'
                                        style={{
                                          fontSize: '12px',
                                          background: 'rgb(255, 91, 92)',
                                          marginLeft: '5px',
                                          color: 'white'
                                        }}
                                      >
                                        بستن
                                      </Button>
                                    </DialogActions>
                                  </Dialog> */}
                                </label>
                                {/* <Accordion> */}
                                <Accordion defaultExpanded>
                                  <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls='panel2-content'
                                    id='panel2-header'
                                    sx={{
                                      backgroundColor: '#ccc2ea',
                                      borderRadius: '5px'
                                    }}
                                  >
                                    <Typography
                                      component='span'
                                      style={{
                                        width: '50px',
                                        fontSize: '12px',
                                        textIndent: '35px'
                                      }}
                                    ></Typography>
                                    <Typography
                                      component='span'
                                      className='col-2 col-md-4 col-lg-2 col-sm-2'
                                      style={{ fontSize: '12px' }}
                                    >
                                      نام مدرس
                                    </Typography>
                                    <Typography
                                      component='span'
                                      className='col-1 col-md-1 col-lg-2 col-sm-1'
                                      style={{ fontSize: '12px' }}
                                    >
                                      شرح
                                    </Typography>
                                  </AccordionSummary>
                                  <AccordionDetails className='col-12 d-flex flex-column'>
                                    {teachersList.length === 0 ? (
                                      <Typography style={{ fontSize: '12px' }}>
                                        {openINRowTe && (
                                          <div
                                            className='d-flex col-12'
                                            style={{
                                              fontSize: '12px',
                                              marginBottom: '8px',
                                              borderBottom: '1px solid gray'
                                            }}
                                          >
                                            <Typography
                                              component='span'
                                              sx={{
                                                width: '35px'
                                              }}
                                            ></Typography>
                                            <Typography
                                              component='span'
                                              className='col-2'
                                            >
                                              <AsyncPaginate
                                                isDisabled={editNameTea}
                                                menuPortalTarget={null}
                                                //loadOptions={loadPreCode}
                                                key={`teacherData-${
                                                  teachersData?.value || 'empty'
                                                }-${filterTeachersData.length}`}
                                                //key={filteredData.length}
                                                value={
                                                  teachersData?.label
                                                    ? teachersData
                                                    : null
                                                }
                                                menuIsOpen={isMenuOpenTeacher}
                                                onMenuOpen={() =>
                                                  setIsMenuOpenTeacher(true)
                                                }
                                                onMenuClose={() =>
                                                  setIsMenuOpenTeacher(false)
                                                }
                                                isLoading={isDataLoadingTea}
                                                styles={{
                                                  menuList: provided => ({
                                                    ...provided,
                                                    maxHeight: '250px', // ارتفاع حداکثر منو
                                                    overflowY: 'auto' // اگر آیتم زیاد شد اسکرول بیاد
                                                  }),
                                                  menu: provided => ({
                                                    ...provided,
                                                    zIndex: 9999 // اگه منو زیر المان‌ها میفته
                                                  }),
                                                  control: provided => ({
                                                    ...provided,
                                                    fontSize: '10.666px'
                                                  }),
                                                  option: provided => ({
                                                    ...provided,
                                                    fontSize: '12px'
                                                  })
                                                }}
                                                loadOptions={
                                                  loadTrainingTeachersCode
                                                }
                                                getOptionLabel={e => (
                                                  <div
                                                    style={{
                                                      display: 'flex',
                                                      justifyContent:
                                                        'space-between',
                                                      width: '100%',
                                                      alignItems: 'center'
                                                    }}
                                                  >
                                                    <div
                                                      style={{
                                                        textAlign: 'right',
                                                        flex: '3'
                                                      }}
                                                    >
                                                      {e.label}
                                                    </div>
                                                    <div
                                                      style={{
                                                        textAlign: 'right',
                                                        flex: '2'
                                                      }}
                                                    >
                                                      {e.TrainerPersonnelCode}
                                                    </div>
                                                  </div>
                                                )}
                                                onChange={selected => {
                                                  if (selected) {
                                                    setTeachersData(selected)
                                                  } else {
                                                    setTeachersData({})
                                                  }
                                                }}
                                                onInputChange={inputValue => {
                                                  setTextTeach(inputValue)
                                                  return inputValue
                                                }}
                                                isClearable
                                                additional={{ page: 0 }}
                                                isSearchable
                                                placeholder='...'
                                              />
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-5'
                                              sx={{
                                                marginRight: '5px'
                                              }}
                                            >
                                              <textarea
                                                // readOnly={readOnlyTime}
                                                className='form-control col-xxl-4 col-xl-12 col-md-12 size rtl'
                                                placeholder='شرح'
                                                style={{
                                                  resize: 'none',
                                                  padding: '5px',
                                                  fontSize: '10.666px',
                                                  height: '60px'
                                                }}
                                                value={textareaTeachers || ''}
                                                onChange={e =>
                                                  setTextareaTeachers(
                                                    e.target.value
                                                  )
                                                }
                                              ></textarea>
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-1'
                                              sx={{
                                                marginRight: '15px',
                                                textAlign: 'center'
                                              }}
                                            >
                                              <button
                                                className='btn btn-sm btn-success col-7 mb-2'
                                                onClick={handleSaveTeachers}
                                              >
                                                <FontAwesomeIcon
                                                  icon={faCheck}
                                                  style={{
                                                    fontSize: '20px',
                                                    color: 'white'
                                                  }}
                                                />
                                              </button>
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-1'
                                            >
                                              <button
                                                className='btn btn-sm btn-secondary col-7 mb-2'
                                                onClick={
                                                  handleCloseDialogTeachers
                                                }
                                              >
                                                <FontAwesomeIcon
                                                  icon={faXmark}
                                                  style={{
                                                    fontSize: '20px',
                                                    color: 'white'
                                                  }}
                                                />
                                              </button>
                                            </Typography>
                                          </div>
                                        )}
                                      </Typography>
                                    ) : (
                                      <>
                                        {teachersList.map((person, idx) => {
                                          const isEditingTe =
                                            editIndexFapenTe === idx
                                          return (
                                            <div
                                              key={idx}
                                              className='d-flex col-12'
                                              style={{
                                                fontSize: '12px',
                                                marginBottom: '8px',
                                                borderBottom: '1px solid gray'
                                              }}
                                            >
                                              <FontAwesomeIcon
                                                icon={faPen}
                                                onClick={() => {
                                                  if (unchangeable) {
                                                    showToast(
                                                      'warn',
                                                      'شما اتمام دوره را ثبت کرده اید و فقط میتوانید جزئیات را مشاهده کنید.'
                                                    )
                                                  }
                                                  // else if (isINCourses) {
                                                  //   showToast(
                                                  //     "warn",
                                                  //     "دوره شروع شده است و امکان ویرایش مدرس وجود ندارد."
                                                  //   );
                                                  // }
                                                  else {
                                                    handleEditTeachers(idx)
                                                    setEditIndexFapenTe(idx)
                                                  }
                                                }}
                                                style={{
                                                  fontSize: '17px',
                                                  color: 'rgb(177 94 255)',
                                                  cursor: 'pointer',
                                                  transition:
                                                    'all 500ms linear',
                                                  visibility: unchangeable
                                                    ? 'hidden'
                                                    : 'visible'
                                                }}
                                                className='iconHover'
                                                disabled={isINCourses}
                                              />
                                              <FontAwesomeIcon
                                                icon={faTrashCan}
                                                onClick={() => {
                                                  if (unchangeable) {
                                                    showToast(
                                                      'warn',
                                                      'شما اتمام دوره را ثبت کرده اید و فقط میتوانید جزئیات را مشاهده کنید.'
                                                    )
                                                  }
                                                  // else if (isINCourses) {
                                                  //   showToast(
                                                  //     "warn",
                                                  //     "دوره شروع شده است و امکان حذف مدرس وجود ندارد."
                                                  //   );
                                                  // }
                                                  else {
                                                    handleDeleteTeacherss(idx)
                                                  }
                                                }}
                                                style={{
                                                  fontSize: '17px',
                                                  color: 'rgb(244 0 255)',
                                                  cursor: 'pointer',
                                                  transition:
                                                    'all 500ms linear',
                                                  visibility: unchangeable
                                                    ? 'hidden'
                                                    : 'visible',
                                                  marginRight: '5px'
                                                }}
                                                className='iconHover'
                                              />
                                              {isEditingTe ? (
                                                <>
                                                  <Typography
                                                    component='span'
                                                    className='col-2'
                                                  >
                                                    <AsyncPaginate
                                                      isDisabled={editNameTea}
                                                      menuPortalTarget={null}
                                                      //loadOptions={loadPreCode}
                                                      key={`teacherData-${
                                                        teachersData?.value ||
                                                        'empty'
                                                      }-${
                                                        filterTeachersData.length
                                                      }`}
                                                      //key={filteredData.length}
                                                      value={
                                                        teachersData?.label
                                                          ? teachersData
                                                          : null
                                                      }
                                                      menuIsOpen={
                                                        isMenuOpenTeacher
                                                      }
                                                      onMenuOpen={() =>
                                                        setIsMenuOpenTeacher(
                                                          true
                                                        )
                                                      }
                                                      onMenuClose={() =>
                                                        setIsMenuOpenTeacher(
                                                          false
                                                        )
                                                      }
                                                      isLoading={
                                                        isDataLoadingTea
                                                      }
                                                      styles={{
                                                        menuList: provided => ({
                                                          ...provided,
                                                          maxHeight: '250px', // ارتفاع حداکثر منو
                                                          overflowY: 'auto' // اگر آیتم زیاد شد اسکرول بیاد
                                                        }),
                                                        menu: provided => ({
                                                          ...provided,
                                                          zIndex: 9999 // اگه منو زیر المان‌ها میفته
                                                        }),
                                                        control: provided => ({
                                                          ...provided,
                                                          fontSize: '10.666px'
                                                        }),
                                                        option: provided => ({
                                                          ...provided,
                                                          fontSize: '12px'
                                                        })
                                                      }}
                                                      loadOptions={
                                                        loadTrainingTeachersCode
                                                      }
                                                      getOptionLabel={e => (
                                                        <div
                                                          style={{
                                                            display: 'flex',
                                                            justifyContent:
                                                              'space-between',
                                                            width: '100%',
                                                            alignItems: 'center'
                                                          }}
                                                        >
                                                          <div
                                                            style={{
                                                              textAlign:
                                                                'right',
                                                              flex: '3'
                                                            }}
                                                          >
                                                            {e.label}
                                                          </div>
                                                          <div
                                                            style={{
                                                              textAlign:
                                                                'right',
                                                              flex: '2'
                                                            }}
                                                          >
                                                            {
                                                              e.TrainerPersonnelCode
                                                            }
                                                          </div>
                                                        </div>
                                                      )}
                                                      onChange={selected => {
                                                        if (selected) {
                                                          setTeachersData(
                                                            selected
                                                          )
                                                        } else {
                                                          setTeachersData({})
                                                        }
                                                      }}
                                                      onInputChange={inputValue => {
                                                        setTextTeach(inputValue)
                                                        return inputValue
                                                      }}
                                                      isClearable
                                                      additional={{ page: 0 }}
                                                      isSearchable
                                                      placeholder='...'
                                                    />
                                                  </Typography>
                                                  <Typography
                                                    component='span'
                                                    className='col-5'
                                                    sx={{
                                                      marginRight: '5px'
                                                    }}
                                                  >
                                                    <textarea
                                                      // readOnly={readOnlyTime}
                                                      className='form-control col-xxl-4 col-xl-12 col-md-12 size rtl'
                                                      placeholder='شرح'
                                                      style={{
                                                        resize: 'none',
                                                        padding: '5px',
                                                        fontSize: '10.666px',
                                                        height: '60px'
                                                      }}
                                                      value={
                                                        textareaTeachers || ''
                                                      }
                                                      onChange={e =>
                                                        setTextareaTeachers(
                                                          e.target.value
                                                        )
                                                      }
                                                    ></textarea>
                                                  </Typography>
                                                  <Typography
                                                    component='span'
                                                    className='col-1'
                                                    sx={{
                                                      marginRight: '15px',
                                                      textAlign: 'center'
                                                    }}
                                                  >
                                                    <button
                                                      className='btn btn-sm btn-success col-7 mb-2'
                                                      onClick={
                                                        handleSaveTeachers
                                                      }
                                                    >
                                                      <FontAwesomeIcon
                                                        icon={faCheck}
                                                        style={{
                                                          fontSize: '20px',
                                                          color: 'white'
                                                        }}
                                                      />
                                                    </button>
                                                  </Typography>
                                                  <Typography
                                                    component='span'
                                                    className='col-1'
                                                  >
                                                    <button
                                                      className='btn btn-sm btn-secondary col-7 mb-2'
                                                      onClick={
                                                        handleCloseDialogTeachers
                                                      }
                                                    >
                                                      <FontAwesomeIcon
                                                        icon={faXmark}
                                                        style={{
                                                          fontSize: '20px',
                                                          color: 'white'
                                                        }}
                                                      />
                                                    </button>
                                                  </Typography>
                                                </>
                                              ) : (
                                                <>
                                                  <Typography
                                                    component='span'
                                                    className='col-2'
                                                    sx={{ textIndent: '8px' }}
                                                  >
                                                    {person.teacherLabel}
                                                  </Typography>
                                                  <Typography
                                                    component='span'
                                                    className='col-5'
                                                    sx={{ textIndent: '8px' }}
                                                  >
                                                    {person.textareaTeachers}
                                                  </Typography>
                                                </>
                                              )}
                                            </div>
                                          )
                                        })}
                                        {openINRowTe && (
                                          <div
                                            className='d-flex col-12'
                                            style={{
                                              fontSize: '12px',
                                              marginBottom: '8px',
                                              borderBottom: '1px solid gray'
                                            }}
                                          >
                                            <Typography
                                              component='span'
                                              sx={{
                                                width: '35px'
                                              }}
                                            ></Typography>
                                            <Typography
                                              component='span'
                                              className='col-2'
                                            >
                                              <AsyncPaginate
                                                isDisabled={editNameTea}
                                                menuPortalTarget={null}
                                                //loadOptions={loadPreCode}
                                                key={`teacherData-${
                                                  teachersData?.value || 'empty'
                                                }-${filterTeachersData.length}`}
                                                //key={filteredData.length}
                                                value={
                                                  teachersData?.label
                                                    ? teachersData
                                                    : null
                                                }
                                                menuIsOpen={isMenuOpenTeacher}
                                                onMenuOpen={() =>
                                                  setIsMenuOpenTeacher(true)
                                                }
                                                onMenuClose={() =>
                                                  setIsMenuOpenTeacher(false)
                                                }
                                                isLoading={isDataLoadingTea}
                                                styles={{
                                                  menuList: provided => ({
                                                    ...provided,
                                                    maxHeight: '250px', // ارتفاع حداکثر منو
                                                    overflowY: 'auto' // اگر آیتم زیاد شد اسکرول بیاد
                                                  }),
                                                  menu: provided => ({
                                                    ...provided,
                                                    zIndex: 9999 // اگه منو زیر المان‌ها میفته
                                                  }),
                                                  control: provided => ({
                                                    ...provided,
                                                    fontSize: '10.666px'
                                                  }),
                                                  option: provided => ({
                                                    ...provided,
                                                    fontSize: '12px'
                                                  })
                                                }}
                                                loadOptions={
                                                  loadTrainingTeachersCode
                                                }
                                                getOptionLabel={e => (
                                                  <div
                                                    style={{
                                                      display: 'flex',
                                                      justifyContent:
                                                        'space-between',
                                                      width: '100%',
                                                      alignItems: 'center'
                                                    }}
                                                  >
                                                    <div
                                                      style={{
                                                        textAlign: 'right',
                                                        flex: '3'
                                                      }}
                                                    >
                                                      {e.label}
                                                    </div>
                                                    <div
                                                      style={{
                                                        textAlign: 'right',
                                                        flex: '2'
                                                      }}
                                                    >
                                                      {e.TrainerPersonnelCode}
                                                    </div>
                                                  </div>
                                                )}
                                                onChange={selected => {
                                                  if (selected) {
                                                    setTeachersData(selected)
                                                  } else {
                                                    setTeachersData({})
                                                  }
                                                }}
                                                onInputChange={inputValue => {
                                                  setTextTeach(inputValue)
                                                  return inputValue
                                                }}
                                                isClearable
                                                additional={{ page: 0 }}
                                                isSearchable
                                                placeholder='...'
                                              />
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-5'
                                              sx={{
                                                marginRight: '5px'
                                              }}
                                            >
                                              <textarea
                                                // readOnly={readOnlyTime}
                                                className='form-control col-xxl-4 col-xl-12 col-md-12 size rtl'
                                                placeholder='شرح'
                                                style={{
                                                  resize: 'none',
                                                  padding: '5px',
                                                  fontSize: '10.666px',
                                                  height: '60px'
                                                }}
                                                value={textareaTeachers || ''}
                                                onChange={e =>
                                                  setTextareaTeachers(
                                                    e.target.value
                                                  )
                                                }
                                              ></textarea>
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-1'
                                              sx={{
                                                marginRight: '15px',
                                                textAlign: 'center'
                                              }}
                                            >
                                              <button
                                                className='btn btn-sm btn-success col-7 mb-2'
                                                onClick={handleSaveTeachers}
                                              >
                                                <FontAwesomeIcon
                                                  icon={faCheck}
                                                  style={{
                                                    fontSize: '20px',
                                                    color: 'white'
                                                  }}
                                                />
                                              </button>
                                            </Typography>
                                            <Typography
                                              component='span'
                                              className='col-1'
                                            >
                                              <button
                                                className='btn btn-sm btn-secondary col-7 mb-2'
                                                onClick={
                                                  handleCloseDialogTeachers
                                                }
                                              >
                                                <FontAwesomeIcon
                                                  icon={faXmark}
                                                  style={{
                                                    fontSize: '20px',
                                                    color: 'white'
                                                  }}
                                                />
                                              </button>
                                            </Typography>
                                          </div>
                                        )}
                                      </>
                                    )}
                                  </AccordionDetails>
                                  <Divider orientation='vertical' flexItem />
                                </Accordion>
                              </div>
                              <div className='d-flex justify-content-end align-items-end col-12 col-xxl-12 col-xl-12 col-lg-3 col-md-4 size rtl ms-2 mt-3'>
                                <div className='col-md-3 mb-1 d-flex justify-content-end '>
                                  <button
                                    type='button'
                                    className='btn btn-md btn-primary '
                                    color='inherit'
                                    // onClick={() => handleSubmitD(cardItem)}
                                    onClick={e => {
                                      // if (!unchangeable) {
                                      e.preventDefault()
                                      handleSubmitD(cardItem)
                                      // }
                                    }}
                                    // isDisabled={unchangeable}
                                    // disabled={unchangeable}
                                    style={{ height: '36px', fontSize: '12px' }}
                                  >
                                    ذخیره
                                  </button>
                                  <button
                                    type='button'
                                    className='btn btn-md btn-danger mx-2'
                                    onClick={() => {
                                      handleClose()
                                      history.push('/app/ListOfCourses')
                                    }}
                                    style={{ height: '36px', fontSize: '12px' }}
                                  >
                                    انصراف
                                  </button>
                                </div>
                              </div>
                            </div>
                          </List>
                          {/* </Dialog> */}
                        </div>
                      </div>

                      {/* show alert for changing کد دوره آموزش */}
                      <Dialog
                        open={confirmDialogOpen}
                        onClose={() => setConfirmDialogOpen(false)}
                      >
                        <DialogTitle>تأیید تغییر دوره آموزش</DialogTitle>
                        <DialogContent>
                          <DialogContentText>
                            تغییر دوره آموزش باعث پاک شدن تمامی اطلاعات پرسنل و
                            مدرسین می‌شود. آیا مطمئن هستید که می‌خواهید ادامه
                            دهید؟
                          </DialogContentText>
                        </DialogContent>
                        <DialogActions>
                          <Button
                            onClick={() => setConfirmDialogOpen(false)}
                            color='primary'
                          >
                            لغو
                          </Button>

                          <Button
                            onClick={() => {
                              setPersonnelList([])
                              setTeachersList([])
                              setConfirmDialogOpen(false)

                              // if (pendingTrainingCode) {
                              // const selected = pendingTrainingCode;
                              setTrainingCode({})
                              // getCertificateType(selected.value);
                              // getCertificateType(selectedCompanies);
                              // getGoalType(selectedCompanies);
                              // getMethodType(selectedCompanies);
                              // getTrainerCodeLookupPerson(selectedCompanies);
                              // getTrainerCodeLookupTeachers(selectedCompanies);
                              resetTrainingForm()
                              // setPendingTrainingCode(null); // مهم برای دفعات بعدی
                              // setFilterdCertificateType([]);
                              // setFilterdMethodTypeCode([]);
                              // setFilterdTrainingGoalCode([]);

                              // }
                              setChangeCompenyOK(true)
                              changeCheckbox(iDCheckBox)
                            }}
                            color='error'
                            autoFocus
                          >
                            تأیید
                          </Button>
                        </DialogActions>
                      </Dialog>

                      {/* show alert for active checkbox for finishing دوره */}
                      {confirmDialogOpenfinish && (
                        <Dialog
                          open={confirmDialogOpenfinish}
                          onClose={() => setConfirmDialogOpenfinish(false)}
                        >
                          <DialogTitle>تأیید اتمام آموزش</DialogTitle>
                          <DialogContent>
                            <DialogContentText>
                              بعد از ثبت و ذخیره اطلاعات، اطلاعات غیر قابل تغییر
                              خواهند بود. آیا مطمئن هستید که می‌خواهید ادامه
                              دهید؟
                              <div style={{ color: 'green' }}>
                                <br />
                                اگر اشتباه دکمه تایید را زدید، دکمه ذخیره را
                                نزنید و کنسل کنید.
                              </div>
                            </DialogContentText>
                          </DialogContent>
                          <DialogActions>
                            <Button
                              onClick={() => setConfirmDialogOpenfinish(false)}
                              color='primary'
                            >
                              لغو
                            </Button>

                            <Button
                              onClick={() => {
                                setConfirmDialogOpenfinish(false)
                                setUnchangeable(prev => !prev)
                              }}
                              color='error'
                              autoFocus
                            >
                              تأیید
                            </Button>
                          </DialogActions>
                        </Dialog>
                      )}
                    </ThemeProvider>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
export default DetailsListOfCourses
