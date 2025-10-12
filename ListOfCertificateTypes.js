import { useState, useEffect, useRef, useContext } from 'react'
import Stack from '@mui/material/Stack'
import { theme } from './theme'
import { ThemeProvider, Pagination } from '@mui/material'
import { Box } from '@mui/material'
import BASE_URL from '../login/api/baseUrl'
import CustomButton from './assets/Button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { faReceipt } from '@fortawesome/free-solid-svg-icons'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import SelectActionCard from './assets/Card'
import * as React from 'react'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
// import List from '@mui/material/List'
// import AppBar from '@mui/material/AppBar'
// import Toolbar from '@mui/material/Toolbar'
// import Slide from '@mui/material/Slide'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import { useMediaQuery } from '@mui/material'
// import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import './assets/css/style.css'
import './assets/css/toast.css'
import { Toast } from 'primereact/toast'
import 'primereact/resources/themes/saga-green/theme.css'
import 'primereact/resources/primereact.min.css'
import 'primeicons/primeicons.css'
import Backdrop from '@mui/material/Backdrop'
import CircularProgress from '@mui/material/CircularProgress'
import { useHistory } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import { TabsContext } from '../../context/TabsContext'
import Tooltip from '@mui/material/Tooltip'
import { Select, MenuItem, FormControl } from '@mui/material'
// const CI = sessionStorage.getItem("companyId");
// const UN = sessionStorage.getItem("userNamePWA");
// const userName = localStorage.getItem("name");

const ListOfCertificateTypes = () => {
  const [loading, setLoading] = useState()
  const [text, setText] = useState('')
  const [openAlert, setOpenAlert] = useState(false)
  const [cardItem, setCardItem] = useState({})
  const [selectedCard, setSelectedCard] = useState(0)
  const [cards, setCards] = useState([])
  const [cardPwaTrainerId, setCardPwaTrainerId] = useState([])
  const [PageNum, setPageNum] = useState(1)
  const [PageSize, setPageSize] = useState(15)
  const [ToltalPage, setToltalPage] = useState(1)
  const [PageSizeInput, setPageSizeInput] = useState(15)
  const [PageNumInput, setPageNumInput] = useState(1)
  const controller = useRef(null)
  // const [skipNextFetch, setSkipNextFetch] = useState(false);
  let skipNextFetch = false

  const history = useHistory()
  const location = useLocation()
  const message = location.state?.message
  const reLoadPage = location.state?.reLoadPage
  let topColumn = [1, 2, 3]
  const { tabs = [], setTabs = () => {} } = useContext(TabsContext) || {}
  //mobile size
  const isMobile = useMediaQuery('(max-width:768px)')
  const isTablet = useMediaQuery('(min-width:769px) and (max-width:992px)')

  // تعیین تعداد آیتم‌هایی که نمایش داده میشن
  let itemsToShow

  if (isMobile) {
    itemsToShow = 1
  } else if (isTablet) {
    itemsToShow = 3
  } else {
    itemsToShow = 4
  }
  const visibleItems = topColumn.slice(0, itemsToShow)

  //show toast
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
  useEffect(() => {
    if (location.state?.message) {
      if (message) {
        showToast('success', message)
        // getFunc(text, PageNum, PageSize)
      }
      if (reLoadPage) {
        getFunc(text, PageNum, PageSize)
      }
    }
  }, [location.state])
  //get list of Certificate
  useEffect(() => {
    if (text !== '') {
      skipNextFetch = true
      setPageNum(1)
      getFunc(text, 1, PageSize)
    } else {
      skipNextFetch = false
      setPageNum(1)
      getFunc(text, 1, PageSize)
    }
  }, [text])
  useEffect(() => {
    if (skipNextFetch) {
      skipNextFetch = false
      getFunc(text, PageNum, PageSize)
      return
    }
    getFunc(text, PageNum, PageSize)
  }, [PageNum, PageSize])

  async function getCertificateAll (text, PageNum, PageSize) {
    if (controller.current) {
      controller.current.abort() // لغو درخواست قبلی
    }
    controller.current = new AbortController()
    setLoading(true)
    fetch(
      `${BASE_URL}/GetPWA_Training_CertificateTypeList?searchName=${text}&pageNumber=${PageNum}&pageSize=${PageSize}`,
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
        setLoading(false)

        if (Array.isArray(data) && data.length === 0) {
          setCards([])
          setToltalPage(1) // یا 0 بسته به پیجینیشن
          showToast('info', 'نتیجه‌ای یافت نشد.')
        } else {
          setCards(data)
          setToltalPage(data[0].totalPages) // فقط وقتی data.length > 0
        }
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
  async function getFunc (text, PageNum, PageSize) {
    await getCertificateAll(text, PageNum, PageSize)
  }

  // تابعی که برای باز کردن دیالوگ هنگام کلیک روی آیکن faPen استفاده می‌شود
  const handleOpenEditDialog = card => {
    history.push(
      `/app/DetailsListOfCertificateTypes?idCer=${card.PwaCertificateTypeId}`
    )
    handleClose()
  }
  //نمایش دیالوگ بعد از زدن روی دکمه
  const handleClose = () => {
    setOpenAlert(false)
    setCardItem({})
    let path = '/app/ListOfCertificateTypes'
    const newTabs = tabs.filter(t => t.path !== path)
    if (tabs.length === 1) return

    setTabs(newTabs)
    sessionStorage.setItem('tabs', JSON.stringify(newTabs))

    if ('/app/ListOfCertificateTypes' === path && newTabs.length > 0) {
      // history.push(newTabs[newTabs.length - 1].path);
    }
    // getEmplyeeFilterWithCompanies()
  }
  const handleCloseDELETE = () => {
    setOpenAlert(false)
    setCardItem({})
  }
  //delete certificate
  const handleDeleteItem = card => {
    setOpenAlert(true)
    setCardPwaTrainerId(card.PwaCertificateTypeId)
  }
  const deleteCertificate = async e => {
    e.preventDefault()
    try {
      setLoading(true)
      const response = await fetch(
        `${BASE_URL}/DeletePWA_Training_CertificateType?pwaCertificateTypeId=${cardPwaTrainerId}`,
        { method: 'DELETE' }
      )

      if (!response.ok) {
        throw new Error('خطا در حذف آیتم')
      }
      const result = await response.json()
      if (!result.IsInsert) {
        setOpenAlert(false)
        showToast('error', result.Note)
        setLoading(false)
        // handleClose()
        return
      } else {
        setOpenAlert(false)
        // handleClose()
        setTimeout(() => {
          if (cards.length === 1) {
            getFunc(text, PageNum - 1, PageSize)
          } else {
            getFunc(text, PageNum, PageSize)
          }
        }, 500)
        showToast('success', result.Note)
        setLoading(false)
        return
      }
    } catch (error) {
      //console.error('خطا در حذف:', error);
      setLoading(false)
      showToast(
        'error',
        'متاسفانه مشکلی پیش آمده است، لطفا با پشتیبانی تماس بگیرید.'
      )
    }
    // handleClose()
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
            <span className='text-muted fw-light'>&zwnj;منو /</span> ليست انواع
            گواهينامه &zwnj;
          </h5>

          <div className='col-12 card mb-2'>
            <form>
              <div
                className=''
                style={{
                  marginBottom: '1rem',
                  padding: '0.5rem'
                }}
              >
                <div className='card-body'>
                  <div className='row d-flex justify-content-center'>
                    <div
                      className='col-12 row d-flex justify-content-start'
                      style={{
                        position: 'sticky',
                        top: '93px',
                        backgroundColor: 'white',
                        borderRadius: '5px',
                        padding: '8px'
                      }}
                    >
                      <div className='col-3 col-xxl-1 col-xl-1 col-lg-1 col-md-1 col-sm-2 d-flex justify-content-center size mb-2 me-1 me-sm-0 me-md-1 px-0 '>
                        <Tooltip
                          componentsProps={{
                            tooltip: {
                              sx: {
                                width: '130px',
                                fontSize: '13.5px',
                                padding: '5px 5px',
                                textAlign: 'center'
                              }
                            }
                          }}
                          title='افزودن گواهینامه'
                          arrow
                        >
                          <CustomButton
                            onClick={() => {
                              history.push({
                                pathname: '/app/DetailsListOfCertificateTypes'
                              })
                              handleClose()
                            }}
                            style={{ outline: 'none', position: 'relative' }}
                          >
                            <FontAwesomeIcon
                              icon={faReceipt}
                              style={{ fontSize: '20px', position: 'absolute' }}
                            />
                            <FontAwesomeIcon
                              icon={faStar}
                              style={{
                                fontSize: '13px',
                                position: 'absolute',
                                left: '15px',
                                top: '18px',
                                color: '#e9c213'
                              }}
                            />
                          </CustomButton>
                        </Tooltip>
                      </div>
                      <div className='col-6 col-xxl-3 col-xl-3 col-lg-3 col-md-4 col-sm-6 mb-1 px-0'>
                        <input
                          className='col-12 form-control text-start'
                          id='search-box'
                          type='text'
                          placeholder='جستجو'
                          value={text}
                          onChange={e => setText(e.target.value)}
                          style={{ fontSize: '10.666px', height: '36px' }}
                        />
                      </div>
                    </div>
                    <ThemeProvider theme={theme}>
                      <div
                        className='col-12 col-lg-12 col-md-12 col-sm-12 flex gap-2 gap-xxl-2 gap-xl-2 gap-lg-2 gap-md-2 gap-sm-2'
                        style={{
                          borderRadius: '6px',
                          color: 'rgba(0, 0, 0, 0.87)',
                          display: 'flex',
                          justifyContent: 'center',
                          flexWrap: 'nowrap',
                          gap: '6px',
                          marginTop: '15px'
                        }}
                      >
                        {visibleItems.map((item, index) => (
                          <Paper
                            key={index}
                            className='col-12 col-lg-4 col-md-4 col-sm-12 size rtl flex'
                            elevation={1}
                            sx={{
                              backgroundColor: '#f6d8ff',
                              padding: '6px 0px',
                              borderRadius: '8px',
                              boxSizing: 'content-box',
                              marginBottom: '13px'
                            }}
                            style={{
                              display: 'flex',
                              flexDirection: 'row',
                              justifyContent: 'space-between'
                            }}
                          >
                            <div
                              style={{
                                textAlign: 'center',
                                display: 'inline-block',
                                fontSize: '0.7rem',
                                textIndent: '45px'
                              }}
                              className='col-md-5 col-sm-4 size rtl text-md-center'
                            >
                              شرح
                            </div>
                            <div
                              style={{
                                textAlign: 'center',
                                display: 'inline-block',
                                fontSize: '0.7rem',
                                textIndent: '45px'
                              }}
                              className='col-md-5 col-sm-4 size rtl text-md-center'
                            >
                              یادداشت
                            </div>
                          </Paper>
                        ))}
                      </div>

                      <div
                        className='col-12 col-lg-12 col-md-12 col-sm-12'
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          padding: '0'
                        }}
                      >
                        <Box
                          className='col-12 col-lg-12 col-md-12 col-sm-12'
                          sx={{
                            width: '100%',
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'flex-start',
                            flexWrap: 'wrap',
                            columnGap: {
                              xl: '16px',
                              lg: '17px',
                              md: '9px',
                              sm: '9px'
                            },
                            rowGap: '15px',
                            padding: 0,
                            marginRight: {
                              sm: '10px',
                              md: '9px'
                            }
                          }}
                        >
                          {Array.isArray(cards) &&
                            cards.length > 0 &&
                            cards.map((card, index) => (
                              <SelectActionCard
                                key={index}
                                flName={card.Description}
                                note={card.Note}
                                index={index}
                                selectedCard={selectedCard}
                                IsInternal={card.Deleteable}
                                setSelectedCard={setSelectedCard}
                                onEditClick={() => {
                                  handleOpenEditDialog(card)
                                  setCardItem(card)
                                }} // مخصوص faPen
                                onDeleteClick={() => {
                                  handleDeleteItem(card)
                                  setCardItem(card)
                                }} // مخصوص faTrashCan
                                className='col-12 col-lg-12 col-md-12 col-sm-12 flex gap-2 gap-xxl-3 gap-xl-3 gap-lg-2 gap-md-2 gap-sm-2'
                              />
                            ))}
                        </Box>
                        <div className='col-12 col-lg-12 col-md-12 col-sm-12 d-flex justify-content-center mt-4'>
                          <Stack
                            direction='row'
                            spacing={2}
                            alignItems='center'
                            justifyContent='center'
                            style={{
                              display: 'flex',
                              justifyContent: 'center',
                              textAlign: 'center'
                            }}
                          >
                            <Pagination
                              count={ToltalPage}
                              page={PageNum}
                              onChange={(event, value) => setPageNum(value)}
                              showFirstButton
                              showLastButton
                            />
                            {/* <Tooltip
                                            componentsProps={{
                                              tooltip: {
                                                sx: {
                                                  width: '130px',
                                                  fontSize: '13.5px',
                                                  padding: '5px 5px',
                                                  textAlign: 'center'
                                                }
                                              }
                                            }}
                                            title='تعداد آیتم های نمایش'
                                            arrow
                                          >
                                            <input
                                              type='text'
                                              inputMode='numeric'
                                              pattern='[0-9]*'
                                              className='form-control text-center'
                                              style={{
                                                width: '40px',
                                                fontSize: '10.666px',
                                                height: '30px'
                                              }}
                                              value={PageSizeInput}
                                               onChange={e => {
                                  const value = e.target.value
                                  if (/^\d*$/.test(value)) {
                                    setPageSizeInput(value)
                                  }
                                }}
                                onBlur={() => {
                                  if (PageSizeInput === '') {
                                    setPageSizeInput(PageSize.toString())
                                  }
                                }}
                                              onKeyDown={e => {
                                                if (e.key === 'Enter') {
                                                  const parsed = parseInt(
                                                    PageSizeInput,
                                                    10
                                                  )
                                                  if (
                                                    !isNaN(parsed) &&
                                                    parsed > 0
                                                  ) {
                                                    setPageSize(parsed)
                                                    setPageNum(1)
                                                  }
                                                }
                                              }}
                                            />
                                          </Tooltip> */}
                            <Tooltip
                              componentsProps={{
                                tooltip: {
                                  sx: {
                                    width: '130px',
                                    fontSize: '13.5px',
                                    padding: '5px 5px',
                                    textAlign: 'center'
                                  }
                                }
                              }}
                              placement='left'
                              title='تعداد آیتم های نمایش'
                              arrow
                            >
                              <FormControl size='small'>
                                <Select
                                  value={PageSizeInput}
                                  onChange={e => {
                                    setPageSizeInput(e.target.value)
                                    const parsed = parseInt(e.target.value, 10)
                                    setPageSize(parsed)
                                    setPageNum(1)
                                  }}
                                  displayEmpty
                                  sx={{
                                    width: '65px',
                                    height: '30px',
                                    fontSize: '12px',
                                    textAlign: 'center',
                                    borderRadius: '5px',
                                    '.MuiSelect-select': {
                                      paddingRight: '10px',
                                      textAlign: 'center'
                                    }
                                  }}
                                >
                                  {[15, 30, 60, 75, 99].map(size => (
                                    <MenuItem key={size} value={size}>
                                      {size}
                                    </MenuItem>
                                  ))}
                                </Select>
                              </FormControl>
                            </Tooltip>
                            {/* <Tooltip
                                            componentsProps={{
                                              tooltip: {
                                                sx: {
                                                  width: '130px',
                                                  fontSize: '13.5px',
                                                  padding: '5px 5px',
                                                  textAlign: 'center'
                                                }
                                              }
                                            }}
                                            title='تغییر صفحه نمایش'
                                            arrow
                                          >
                                            <input
                                              type='text'
                                              inputMode='numeric'
                                              pattern='[0-9]*'
                                              className='form-control text-center'
                                              style={{
                                                width: '40px',
                                                fontSize: '10.666px',
                                                height: '30px'
                                              }}
                                              value={PageNumInput}
                                               onChange={e => {
                                  const value = e.target.value
                                  if (/^\d*$/.test(value)) {
                                    setPageNumInput(value)
                                  }
                                }}
                                onBlur={() => {
                                  if (PageNumInput === '') {
                                    setPageNumInput(PageNum.toString())
                                  }
                                }}
                                              onKeyDown={e => {
                                                if (e.key === 'Enter') {
                                                  const parsed = parseInt(
                                                    PageNumInput,
                                                    10
                                                  )
                                                  if (
                                                    !isNaN(parsed) &&
                                                    parsed > 0
                                                  ) {
                                                    setPageNum(parsed)
                                                    // setPageNum(1) // بازگشت به صفحه اول
                                                  }
                                                }
                                              }}
                                            />
                                          </Tooltip> */}
                          </Stack>
                        </div>
                      </div>

                      {openAlert && (
                        <React.Fragment>
                          <Dialog
                            open={openAlert}
                            onClose={handleCloseDELETE}
                            aria-labelledby='alert-dialog-title'
                            aria-describedby='alert-dialog-description'
                          >
                            <DialogContent>
                              <DialogContentText id='alert-dialog-description'>
                                آیا از حذف گواهینامه با شرح
                                <span style={{ color: '#ff00c8' }}>
                                  {' '}
                                  {cardItem.Description}{' '}
                                </span>
                                اطمینان دارید؟
                              </DialogContentText>
                            </DialogContent>
                            <DialogActions style={{ marginTop: '-15px' }}>
                              <Button
                                onClick={deleteCertificate}
                                autoFocus
                                style={{ minWidth: '25px' }}
                              >
                                <FontAwesomeIcon
                                  icon={faCheck}
                                  style={{ fontSize: '25px', color: 'green' }}
                                />
                              </Button>
                              <Button
                                onClick={handleCloseDELETE}
                                style={{ minWidth: '25px' }}
                              >
                                <FontAwesomeIcon
                                  icon={faXmark}
                                  style={{ fontSize: '25px', color: 'red' }}
                                />
                              </Button>
                            </DialogActions>
                          </Dialog>
                        </React.Fragment>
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
export default ListOfCertificateTypes
