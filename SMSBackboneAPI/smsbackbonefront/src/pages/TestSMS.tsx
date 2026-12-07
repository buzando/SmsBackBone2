import { Box, Divider, Typography, Select, MenuItem, TextField, InputLabel, FormControl, IconButton, Tooltip, Checkbox } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ArrowBackIosNewIcon from '../assets/icon-punta-flecha-bottom.svg';
import axios from "../components/commons/AxiosInstance";
import { useState, useEffect } from "react";
import '../components/commons/CSS/Templates.css';
import SecondaryButton from '../components/commons/SecondaryButton'
import MainButton from '../components/commons/MainButton'
import { Modal } from "@mui/material";
import infoicon from '../assets/Icon-info.svg';
import infoiconerror from '../assets/Icon-infoerror.svg';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';
import SnackBar from "../components/commons/ChipBar";
import ModalError from "../components/commons/ModalError";
import { removeAccents } from '../utils/textsanitizier';
import CheckboxSelect from "../assets/CheckboxSelect.svg";
import CheckboxDefault from "../assets/CheckboxDefault.svg";
import { hasAssignedPermission, ROLE_PERMISSION_CODES } from './permisions';
import redInfoIconOne from '../assets/redInfoIconOne.svg';
export interface Template {
  id: number;
  name: string;
  message: string;
  creationDate: string; // DateTime en C# es string en JS/TS
  idRoom: number;
}


import Iconeyesopen from '../assets/Iconeyesopen.svg';

export default function TestSMS() {
  const canSendShortSms = hasAssignedPermission(ROLE_PERMISSION_CODES.SMS_TEST_SHORT);
  const canSendLongSms = hasAssignedPermission(ROLE_PERMISSION_CODES.SMS_TEST_LONG);
  const canSendTemplateSms = hasAssignedPermission(ROLE_PERMISSION_CODES.SMS_TEST_TEMPLATE);
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [numbersData, setNumbersData] = useState<{ id: number; number: string }[]>([]);
  const [Loading, setLoading] = useState(false);
  const [fromNumber, setFromNumber] = useState("");
  const [toNumber, setToNumber] = useState("");
  const [selectedTemplateId, setSelectedTemplateId] = useState("");
  const isViewButtonEnabled = Boolean(selectedTemplateId);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<{ id: number, name: string, message: string } | null>(null);
  const [toNumberError, setToNumberError] = useState(false);
  // const [message, setMessage] = useState("");
  // const [messageError, setMessageError] = useState(false);
  // const maxCharacters = 160;
  const [message, setMessage] = useState("");
  const [messageError, setMessageError] = useState(false);

  const [showPasteWarning, setShowPasteWarning] = useState(false);

  const [mensajeConcatenado, setMensajeConcatenado] = useState(false);
  const [caracterEspecial, setCaracterEspecial] = useState(false);

  const maxCharacters = caracterEspecial
    ? (mensajeConcatenado ? 201 : 70)
    : (mensajeConcatenado ? 459 : 160);

  const sanitizeMessage = (value: string) => {
    if (caracterEspecial) {
      // Permite letras con tilde, ñ, números y los símbolos autorizados.
      return value.replace(
        /[^\p{L}0-9(){}\[\]\/\\\-_.:;"!¡?¿@+−×÷=≠<>%$&\s]/gu,
        ''
      );
    }

    // Sin caracteres especiales: solo letras sin acentos, números y , . $ : /
    value = removeAccents(value);

    return value.replace(
      /[^a-zA-Z0-9,.$:/\s]/g,
      ''
    );
  };
  useEffect(() => {
    setMessage((currentMessage) => {
      const sanitizedMessage = sanitizeMessage(currentMessage);

      return sanitizedMessage.slice(0, maxCharacters);
    });

    setShowPasteWarning(false);
  }, [caracterEspecial, mensajeConcatenado]);

  const [language, setLanguage] = useState(localStorage.getItem('language') || 'es');
  const [templates, setTemplates] = useState<Template[]>([]);
  const [showChipBar, setshowChipBar] = useState(false);
  const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  useEffect(() => {
    i18n.changeLanguage(language);
  }, [language]);

  useEffect(() => {
    fetchNumbersAndTemplates();
  }, []);

  const fetchNumbersAndTemplates = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('userData') || '{}')?.id;
      const salaId = JSON.parse(localStorage.getItem('selectedRoom') || '{}')?.id;

      if (!user || !salaId) {
        return;
      }

      const templatesRequestUrl = `${import.meta.env.VITE_API_GET_GETTEMPLATESBYROOM}${salaId}`;
      const templatesResponse = await axios.get(templatesRequestUrl);


      const numbersRequestUrl = `${import.meta.env.VITE_API_GET_NUMBERS}${user}`;
      const numbersResponse = await axios.get(numbersRequestUrl);


      setNumbersData(numbersResponse.data);
      setTemplates(templatesResponse.data);
    } catch (error) {
      console.error('Error al cargar números o plantillas', error);
    }
  };


  const handleLanguageChange = (e: any) => {
    const newLang = e.target.value;
    setLanguage(newLang);
    i18n.changeLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  const updateSelectedRoomCreditsAfterSend = (smsType: string, quantity: number = 1) => {
    const selectedRoomRaw = localStorage.getItem("selectedRoom");
    if (!selectedRoomRaw) return;

    const selectedRoom = JSON.parse(selectedRoomRaw);

    const currentCredits = Number(selectedRoom.credits || 0);
    const currentShort = Number(selectedRoom.short_sms || 0);
    const currentLong = Number(selectedRoom.long_sms || 0);

    const updatedRoom = {
      ...selectedRoom,
      credits: Math.max(currentCredits - quantity, 0),
      short_sms:
        smsType === "short"
          ? Math.max(currentShort - quantity, 0)
          : currentShort,
      long_sms:
        smsType === "long"
          ? Math.max(currentLong - quantity, 0)
          : currentLong,
    };

    localStorage.setItem("selectedRoom", JSON.stringify(updatedRoom));

    window.dispatchEvent(new Event("storageUpdate"));
  };

  const handleSend = async () => {
    const canSendByType = fromNumber === 'short' ? canSendShortSms : fromNumber === 'long' ? canSendLongSms : false;
    if (selectedTemplateId ? !canSendTemplateSms : !canSendByType) return;
    if (!toNumber || (message.length === 0 && !selectedTemplateId)) {
      console.error('Faltan datos obligatorios');
      return;
    }
    const selectedRoom = JSON.parse(localStorage.getItem("selectedRoom") || "{}");
    const roomId = selectedRoom?.id;
    const clientId = JSON.parse(localStorage.getItem('userData') || '{}');
    try {
      const payload = {
        SmsType: fromNumber,
        To: [toNumber],
        Message: message || null,
        TemplateId: selectedTemplateId || null,
        ClientID: clientId.idCliente || null,
        UserID: clientId.id,
        Room: roomId,
        Concatenate: mensajeConcatenado,
        SpecialCharacter: caracterEspecial,

      };

      const requestUrl = `${import.meta.env.VITE_API_MESSAGE_SEND}`;
      const response = await axios.post(requestUrl, payload);

      if (response.status === 200) {
        const serverMessage = typeof response.data === "string" ? response.data : "";

        if (serverMessage === "OK") {
          setSnackMessage("Se han enviado los mensajes correctamente");
          updateSelectedRoomCreditsAfterSend(fromNumber, payload.To.length);
        } else if (serverMessage) {
          setSnackMessage(serverMessage);
        } else {
          setSnackMessage("No se recibió respuesta del servidor.");
        }

        setshowChipBar(true);
      } else {
        setIsErrorModalOpen(true);
      }
    } catch (error) {
      setIsErrorModalOpen(true);
    } finally {
      setIsPreviewOpen(false);
    }
  };


  return (

    <Box p={3}
      sx={{
        width: "100%",

        mx: "auto",

        px: {
          sm: 2,
          md: 3,
          lg: 3,
        },

        pt: {
          sm: 2,
          md: 3,
        },

        minHeight: "calc(100vh - 64px)",

        overflowX: "hidden", marginTop: "-80px"
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, marginLeft: "32px" }}>
        <IconButton
          onClick={() => navigate('/')}
          sx={{
            p: 0,
            mr: 1,
            ml: '-30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src={ArrowBackIosNewIcon}
            alt="Regresar"
            style={{
              width: 24,
              height: 24,
              transform: 'rotate(270deg)',
              display: 'block'
            }}
          />
        </IconButton>

        <Typography
          variant="h4"
          sx={{
            fontWeight: '500',
            color: '#330F1B',
            fontFamily: 'Poppins',
            fontSize: '26px',
          }}
        >
          {t('pages.testSMS.title')}
        </Typography>
      </Box>

      {/* 
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', position: "absolute", ml: "980px", mt: "-50px" }}>
        <FormControl size="small" sx={{ width: '150px', backgroundColor: "#ffffff" }}>
          <Select value={language} onChange={handleLanguageChange}>
            <MenuItem value="es" sx={{ fontFamily: "Poppins" }}>Español</MenuItem>
            <MenuItem value="en" sx={{ fontFamily: "Poppins" }}>English</MenuItem>
            <MenuItem value="pt" sx={{ fontFamily: "Poppins" }}>Português</MenuItem>
          </Select>
        </FormControl>
      </Box>
      */}
      <Box sx={{ marginLeft: "32px" }}>
        <Divider sx={{ mb: 2.5, mt: 2 }} />

        <Typography sx={{ fontFamily: "Poppins", fontWeight: 500, fontSize: "18px", color: "#330F1B", mb: 1 }}>
          {t('pages.testSMS.smsTestDescription')}
        </Typography>

        <Typography sx={{ fontFamily: "Poppins", fontSize: "14px", mb: 2, color: "#574B4F", mt: 2 }}>
          {t('pages.testSMS.smsSelectDescription')}
        </Typography>

        <Box display="flex" gap={4} mb={3} sx={{ alignItems: "left" }}>
          <Box>
            <Typography sx={{ fontFamily: "Poppins", fontSize: "16px", fontWeight: 500, mb: 1, color: "#330F1B" }}>
              {t('pages.testSMS.from')}
            </Typography>

            <FormControl sx={{
              backgroundColor: "#ffffff",
              fontFamily: "Poppins",
              borderRadius: "8px",
              border: "1px solid #9B9295",
              width: "220px", height: "40px"
            }}>
              <Select defaultValue="" value={fromNumber}
                onChange={(e) => setFromNumber(e.target.value)}
                displayEmpty sx={{
                  color: "#786E71",
                  borderRadius: '8px',
                  fontFamily: 'Poppins',
                  fontSize: '14px', mt: "-8px",
                  '& .MuiSelect-select': {
                    display: 'flex',
                    alignItems: 'center',
                  },
                  '& fieldset': {
                    border: 'none',
                  },
                }}
              >
                <MenuItem value="" sx={{ fontFamily: "Poppins", color: "#786E71" }}>
                  <em>{t('pages.testSMS.numberPlaceholder')}</em>
                </MenuItem>
                <MenuItem value="short" sx={{ fontFamily: "Poppins", color: "#786E71" }}>
                  Número corto
                </MenuItem>
                <MenuItem value="long" sx={{ fontFamily: "Poppins", color: "#786E71" }}>
                  Número largo
                </MenuItem>
              </Select>
            </FormControl>

          </Box>

          <Box sx={{}}>
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: "16px",
                fontWeight: 500,
                mb: 1,
                color: toNumberError ? "#D32F2F" : "#330F1B",
              }}
            >
              {t('pages.testSMS.to')}
            </Typography>

            <TextField fullWidth
              value={toNumber}
              placeholder="5255"
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '');
                setToNumber(value);
                setToNumberError(value.length !== 10);
              }}
              sx={{ width: "221px", height: "54px" }}
              error={toNumberError}
              helperText={toNumberError ? t('pages.testSMS.invalidNumber') : " "}

              InputProps={{
                sx: {
                  backgroundColor: "#FFFFFF", fontFamily: "Poppins",
                  '&::placeholder': {
                    color: '#786E71',
                    opacity: 0.8,
                    fontFamily: "Poppins"
                  }
                },
                endAdornment: (
                  <Tooltip
                    placement="bottom-end"
                    componentsProps={{
                      tooltip: {
                        sx: {
                          backgroundColor: "transparent",
                          padding: 0,
                        },
                      },
                    }}
                    title={
                      <Box
                        sx={{
                          backgroundColor: "#FFFFFF",
                          borderRadius: "8px",
                          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                          padding: "8px 12px",
                          fontSize: "14px",
                          fontFamily: "Poppins",
                          color: "#574B4F",
                          whiteSpace: "pre-line",
                          transform: "translate(-10px, -22px)",
                          borderColor: "#00131F3D",
                          borderStyle: "solid",
                          borderWidth: "1px"
                        }}
                      >
                        <>
                          • Solo caracteres numéricos<br />

                        </>
                      </Box>
                    }
                  >
                    <img
                      src={toNumberError ? infoiconerror : infoicon}
                      alt="info"
                      style={{ width: 24, height: 24, marginRight: 8 }}
                    />
                  </Tooltip>
                )
              }}
            />

          </Box>
        </Box>

        <Typography sx={{ fontFamily: "Poppins", fontSize: "14px", mb: 3, color: "#786E71" }}>
          {t('pages.testSMS.writeMessageOrSelect')}
        </Typography>

        <Box className="templates-test-box" >

          <Box className="templates-test-box-one">
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: "16px",
                fontWeight: 500,
                mb: 1,
                color: messageError ? "#D32F2F" : "#330F1B",
              }}
            >
              {t('pages.testSMS.message')}
            </Typography>

            <Box sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'stretch',
              padding: '16px 12px',
              width: '510px',
              border: '1px solid #9B9295',
              minHeight: '128px',
              borderRadius: '6px',
              boxSizing: 'border-box',
              backgroundColor: '#fff'
            }}>
              <TextField className="templates-type-box-text"
                fullWidth
                multiline
                rows={4}
                value={message}
                placeholder={t('pages.testSMS.writeMessageOrSelect')}
                disabled={!!selectedTemplateId}
                onPaste={(e) => {
                  e.preventDefault();

                  const pastedText = sanitizeMessage(
                    e.clipboardData.getData('text')
                  );

                  const textarea = e.currentTarget;
                  const start = textarea.selectionStart;
                  const end = textarea.selectionEnd;

                  const newValue =
                    message.slice(0, start) +
                    pastedText +
                    message.slice(end);

                  const exceedsLimit = newValue.length > maxCharacters;

                  const finalValue = newValue.slice(0, maxCharacters);

                  setMessage(finalValue);
                  setShowPasteWarning(exceedsLimit);
                  setMessageError(false);

                  if (finalValue.trim().length > 0) {
                    setSelectedTemplateId('');
                    setSelectedTemplate(null);
                  }
                }}
                onChange={(e) => {
                  setShowPasteWarning(false);

                  let value = sanitizeMessage(e.target.value);

                  if (value.length > maxCharacters) {
                    value = value.slice(0, maxCharacters);
                  }

                  setMessage(value);
                  setMessageError(false);

                  if (value.trim().length > 0) {
                    setSelectedTemplateId('');
                    setSelectedTemplate(null);
                  }
                }}
                sx={{
                  backgroundColor: '#FFF',
                  '& .MuiOutlinedInput-root': {
                    '& .MuiOutlinedInput-notchedOutline': {
                      border: 'none',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      border: 'none',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      border: 'none',
                    },
                    '&.Mui-error .MuiOutlinedInput-notchedOutline': {
                      border: 'none',
                    },
                  },
                }}
                error={messageError}
                helperText={messageError ? t('pages.testSMS.invalidFormat') : " "}
                inputProps={{ maxLength: maxCharacters }}
                InputProps={{
                  sx: {
                    padding: 0,
                    '& textarea': {
                      padding: 0,
                      direction: 'ltr',
                      unicodeBidi: 'plaintext',
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                      outline: 'none',
                      overflowY: 'auto',
                      color: '#4C5961',

                      '&::placeholder': {
                        color: '#999',
                        opacity: 1,
                      },
                    },
                  },
                }}
              />
              {caracterEspecial ? (
                <Tooltip
                  title={
                    <Box
                      sx={{
                        backgroundColor: "#FFFFFF",
                        borderRadius: "8px",
                        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                        padding: "8px 12px",
                        fontFamily: "Poppins",
                        fontSize: "14px",
                        color: "#4C5961",
                        whiteSpace: "pre-line",
                        transform: "translate(-10px, -22px)",
                        borderColor: "#00131F3D",
                        borderStyle: "solid",
                        borderWidth: "1px",
                      }}
                    >
                      <>
                        • Máximo 7 variables.
                        <br />
                        • Caracteres permitidos:
                        <br />
                        Letras (con tilde y ñ),
                        <br />
                        números y exclusivamente
                        <br />
                        los siguientes símbolos:
                        <br />
                        (), [], {"{}"}, /, \, -, _, ., :, ;, "", !,
                        <br />
                        ¡, ?, ¿, @, +, −, ×, ÷, =, ≠, &lt;, &gt; y
                        <br />
                        %, $, &amp;.
                      </>
                    </Box>
                  }
                  placement="bottom-end"
                  componentsProps={{
                    tooltip: {
                      sx: {
                        backgroundColor: "transparent",
                        padding: 0,

                      },
                    },
                  }}
                >
                  <img
                    src={messageError || message.length >= maxCharacters ? redInfoIconOne : infoicon}
                    alt="info"
                    style={{ width: 24, height: 24 }}
                  />

                </Tooltip>
              ) : (
                <Tooltip
                  placement="bottom-end"
                  componentsProps={{
                    tooltip: {
                      sx: {
                        backgroundColor: "transparent",
                        padding: 0,
                      },
                    },
                  }}
                  title={<Box className="templates-tooltip-tree"
                    sx={{ padding: "8px 12px", whiteSpace: "pre-line", transform: "translate(-10px, -22px)", }}>
                    <Typography className="templates-tooltip-four">
                      • Máximo 7 variables.
                      <br />
                      • No se aceptan caracteres
                      <br />
                      especiales, excepto:
                      <br />
                      números, punto (.), coma (,),
                      <br />
                      símbolo de dinero ($), dos
                      <br />
                      puntos (:) y diagonal (/).
                    </Typography>
                  </Box>
                  }>
                  <img
                    src={messageError || message.length >= maxCharacters ? redInfoIconOne : infoicon}
                    alt="info"
                    style={{ width: 24, height: 24 }}
                  />
                </Tooltip>
              )}
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '8px', width: '100%', ml: 1 }}>
              <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '3px', justifyContent: 'space-between', width: '97%' }}>
                <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '3px' }}>
                  <Typography
                    variant="caption"
                    sx={{ color: message.length > 0 ? '#8F4D63' : '#9E9E9E', fontFamily: 'Poppins', }}>
                    {message.length}/{maxCharacters}
                  </Typography>

                  {message.length === 0 && !mensajeConcatenado && (
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: 'Poppins',
                        color: message.length > 0 ? '#8F4D63' : '#9E9E9E'
                      }}
                    >
                      caracteres para que el mensaje se realice en un sólo envío.
                    </Typography>)}


                  {message.length >= (caracterEspecial ? 70 : 160) && !mensajeConcatenado && (
                    <Box sx={{ display: 'flex', padding: '4px 8px', alignItems: 'center', borderRadius: '4px', backgroundColor: '#F2E9EC', ml: 1 }}>
                      <Typography variant="caption" sx={{ fontFamily: 'Poppins', color: '#60293C', fontSize: '10px', fontWeight: 500, lineHeight: 'normal' }}>
                        Se alcanzó el límite de caracteres, active concatenación.
                      </Typography>
                    </Box>)}

                  {message.length >= (caracterEspecial ? 201 : 459) &&
                    mensajeConcatenado &&
                    !showPasteWarning && (
                      <Box sx={{ display: 'flex', padding: '4px 8px', alignItems: 'center', borderRadius: '4px', backgroundColor: '#F2E9EC', ml: 1 }}>
                        <Typography variant="caption" sx={{ fontFamily: 'Poppins', color: '#60293C', fontSize: '10px', fontWeight: 500, lineHeight: 'normal' }}>
                          Límite de caracteres excedido.
                        </Typography>
                      </Box>)}
                </Box>
                {mensajeConcatenado && (
                  <Typography sx={{
                    fontFamily: 'Poppins', fontSize: '12px', fontWeight: 400, lineHeight: 'normal', textAlign: 'right',
                    color: message.length > 0 ? '#8F4D63' : '#9E9E9E',
                  }}>
                    Mensajes concatenados: {
                      Math.min(
                        Math.ceil(message.length / (caracterEspecial ? 67 : 153)),
                        3
                      )
                    }/3
                  </Typography>)}
              </Box>

              {showPasteWarning && (
                <Box sx={{ display: 'flex', padding: '4px 8px', alignItems: 'center', borderRadius: '4px', backgroundColor: '#F2E9EC', alignSelf: 'flex-start', }}>
                  <Typography variant="caption" sx={{ fontFamily: 'Poppins', color: '#60293C', fontSize: '10px', fontWeight: 500, lineHeight: 'normal' }}>
                    Límite de caracteres excedido. El texto pegado fue truncado.
                  </Typography>
                </Box>)}
            </Box>


            <Box sx={{ display: 'flex', alignItems: 'flex-Start', alignSelf: 'stretch', flexDirection: 'column', gap: '6px', mt: 1.6 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Checkbox checked={mensajeConcatenado} onChange={(event) => setMensajeConcatenado(event.target.checked)}
                  icon={
                    <img src={CheckboxDefault} alt="UnChecked" style={{ width: 20, height: 20 }} />
                  }
                  checkedIcon={
                    <img src={CheckboxSelect} alt="Checked" style={{ width: 20, height: 20 }} />
                  }
                  sx={{
                    p: 0.5,
                    color: "#8A8185",
                    "&.Mui-checked": { color: "#8F4D63" },
                  }}
                />
                <Typography className='templates-text' sx={{ color: mensajeConcatenado ? '#8F4D63' : '#574B4F' }}>
                  Mensaje concatenado
                </Typography>

                <Tooltip
                  title={
                    <Box className='templates-tooltip-one'>
                      <Typography className='templates-tooltip-two'>
                        Mensaje con más de 160<br />
                        caracteres que se divide en 3<br />
                        partes. Cada parte se cobra<br />
                        por separado.
                      </Typography>
                    </Box>
                  }
                  placement="top"
                  componentsProps={{
                    tooltip: {
                      sx: {
                        backgroundColor: "transparent",
                        padding: 0,

                      },
                    },
                  }}
                >
                  <img src={infoicon} alt={"info"} style={{ width: 24, height: 24 }} />
                </Tooltip>

              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Checkbox checked={caracterEspecial} onChange={(event) => setCaracterEspecial(event.target.checked)}
                  icon={
                    <img src={CheckboxDefault} alt="UnChecked" style={{ width: 20, height: 20 }} />
                  }
                  checkedIcon={
                    <img src={CheckboxSelect} alt="Checked" style={{ width: 20, height: 20 }} />
                  }
                  sx={{
                    p: 0.5,
                    color: "#8A8185",
                    "&.Mui-checked": { color: "#8F4D63" },
                  }}
                />
                <Typography className='templates-text' sx={{ color: caracterEspecial ? '#8F4D63' : '#574B4F' }}>
                  Caracteres especiales
                </Typography>
                <Tooltip
                  title={
                    <Box className='templates-tooltip-one'>
                      <Typography className='templates-tooltip-two'>
                        Límite de 70 caracteres por<br />
                        mensaje: aplicable al<br />
                        ingresar tildes, símbolos o<br />
                        caracteres especiales.
                      </Typography>
                    </Box>
                  }
                  placement="top"
                  componentsProps={{
                    tooltip: {
                      sx: {
                        backgroundColor: "transparent",
                        padding: 0,

                      },
                    },
                  }}
                >
                  <img src={infoicon} alt={"info"} style={{ width: 24, height: 24 }} />
                </Tooltip>
              </Box>

            </Box>

          </Box>

          <Box className="templates-test-box-two">

            <Box className="templates-test-options">
              <Typography sx={{ fontFamily: "Poppins", fontSize: "16px", fontWeight: 500, mb: 1 }}>
                {t('pages.testSMS.template')}
              </Typography>
              <Box display="flex" flexDirection="row" alignItems="center" gap="18px">
                <FormControl className="templates-test-select-temp" size="small"
                  sx={{
                    width: "244px",
                    minWidth: "244px",
                    flexShrink: 0,
                    justifyContent: "flex-start",
                    alignItems: "flex-start",
                  }}>
                  <Select
                    value={selectedTemplateId}
                    onChange={(e) => {
                      const id = e.target.value as string;
                      setSelectedTemplateId(id);

                      setMessage("");
                      setMessageError(false);

                      const template = templates.find(
                        (x) => x.id === Number(id)
                      ) || null;

                      setSelectedTemplate(template);
                    }}
                    disabled={message.trim().length > 0}
                    displayEmpty
                    MenuProps={{
                      PaperProps: {
                        sx: {
                          width: "244px",
                          maxWidth: "244px",
                          maxHeight: "200px",
                          overflowY: "auto",
                        },
                      },
                    }}
                    renderValue={(value) =>
                      value ? (
                        <Box
                          sx={{
                            width: "100%",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            fontFamily: "Poppins",
                            fontSize: "12px",
                          }}
                        >
                          {templates.find(
                            (t) => t.id === Number(value)
                          )?.name || ""}
                        </Box>
                      ) : (
                        <em>
                          {t("pages.testSMS.selectMessagePlaceholder")}
                        </em>
                      )
                    }
                    sx={{
                      color: "#786E71",
                      fontFamily: "Poppins",
                      fontSize: "12px",
                      fontStyle: "normal",
                      fontWeight: 400,
                      marginTop: "-5px",

                      width: "100%",
                      maxWidth: "244px",

                      "& .MuiSelect-select": {
                        display: "block",
                        width: "100%",
                        maxWidth: "100%",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        boxSizing: "border-box",
                      },

                      "& fieldset": {
                        border: "none",
                      },
                    }}
                  >

                    {templates.map((template) => (
                      <MenuItem
                        key={template.id}
                        value={template.id}
                        sx={{
                          display: "block",
                          width: "244px",
                          maxWidth: "244px",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          fontFamily: "Poppins",
                          fontSize: "14px",
                          boxSizing: "border-box",
                        }}
                      >
                        {template.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <IconButton
                  sx={{ p: 0 }}
                  onClick={() => {
                    if (!isViewButtonEnabled) return;

                    const template = templates.find(
                      (t) => t.id === Number(selectedTemplateId)
                    );

                    console.log("Plantilla seleccionada:", template);

                    if (template) {
                      setSelectedTemplate(template);
                      setTimeout(() => setIsPreviewOpen(true), 0);
                    }
                  }}
                  disabled={!isViewButtonEnabled}
                >
                  <Tooltip
                    title="Visualizar"
                    arrow
                    placement="top"
                    componentsProps={{
                      tooltip: {
                        sx: {
                          backgroundColor: "rgba(0, 0, 0, 0.8)",
                          color: "#CCC3C3",
                          fontFamily: "Poppins, sans-serif",
                          fontSize: "12px",
                          padding: "6px 8px",
                          borderRadius: "8px",
                          boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)",
                        },
                      },
                      arrow: {
                        sx: {
                          color: "rgba(0, 0, 0, 0.8)",
                        },
                      },
                    }}
                    PopperProps={{
                      modifiers: [
                        {
                          name: "offset",
                          options: {
                            offset: [0, -12],
                          },
                        },
                      ],
                    }}
                  >
                    <img
                      src={Iconeyesopen}
                      style={{ color: isViewButtonEnabled ? "#7B354D" : "#C4C4C4" }}
                    />
                  </Tooltip>
                </IconButton>
              </Box>
            </Box>

            <Box className="templates-test-buttons">
              <SecondaryButton
                text={t('pages.testSMS.clear')}
                onClick={() => {
                  setSelectedTemplate(null);
                  setFromNumber('');
                  setToNumber('');
                  setSelectedTemplateId('');
                  setMessage('');
                  setMessageError(false);
                  setToNumberError(false);
                }}
              />
              <MainButton
                text={t('pages.testSMS.send')}
                onClick={() => {
                  handleSend();
                }}
                isLoading={Loading}
                disabled={
                  !fromNumber ||
                  (selectedTemplateId ? !canSendTemplateSms : fromNumber === 'short' ? !canSendShortSms : !canSendLongSms) ||
                  toNumber.trim().length === 0 ||
                  toNumberError ||
                  messageError ||
                  (
                    !selectedTemplateId &&
                    message.trim().length === 0
                  )
                }
              />
            </Box>
          </Box>


        </Box>

      </Box>
      <Modal open={isPreviewOpen} onClose={() => setIsPreviewOpen(false)}>
        <Box
          sx={{
            display: 'flex', alignItems: 'flex-start', flexDirection: 'column',
            width: '556px', height: '417px',
            backgroundColor: 'white',
            borderRadius: 2,
            p: 3,
            mx: 'auto',
            my: '10%',
            fontFamily: 'Poppins',
            outline: 'none', gap: '16px'
          }}
        >
          <Typography fontWeight="600" fontSize="18px" color="#330F1B" mb={0}>
            {t('pages.testSMS.preview')} <span style={{ color: '#7B354D', fontFamily: "Poppins", fontWeight: "500" }}>{selectedTemplate?.name || ''}</span>
          </Typography>

          <Box sx={{
            backgroundColor: '#F2EBEDCC',
            borderRadius: 2,
            padding: 2,
            width: '508px',
            height: '300px',
            maxHeight: '300px',
            border: "2px solid #C6BFC299",
            boxSizing: 'border-box',
            overflowY: 'auto',
            overflowX: 'hidden',
            overflowWrap: 'anywhere',
          }}>
            <Typography fontSize="15px" color="#3A3A3A" fontFamily="Poppins" fontWeight="500"
              sx={{
                whiteSpace: 'pre-wrap',
                overflowWrap: 'anywhere',
                wordBreak: 'break-word',
              }}>
              {selectedTemplate?.message || ''}
            </Typography>
          </Box>

          <Box display="flex" justifyContent="space-between" width="100%" alignItems="center">
            <SecondaryButton text={t('pages.testSMS.cancel')} onClick={() => setIsPreviewOpen(false)} />
            <MainButton text={t('pages.testSMS.send')} onClick={() => {
              handleSend();
            }} isLoading={Loading} disabled={selectedTemplateId ? !canSendTemplateSms : (fromNumber === 'short' ? !canSendShortSms : !canSendLongSms)} />
          </Box>
        </Box>
      </Modal>

      {showChipBar && (
        <SnackBar
          message={snackMessage}
          buttonText="Cerrar"
          onClose={() => setshowChipBar(false)}
        />
      )}
      <ModalError
        isOpen={isErrorModalOpen}
        title="Error al enviar"
        message="Intentelo mas tarde"
        buttonText="Cerrar"
        onClose={() => setIsErrorModalOpen(false)}
      />
    </Box>
  );
}
