import React, { useState, useRef } from 'react';
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  InputAdornment,
  Popper,
  Paper,
  Menu,
  ClickAwayListener,
  Tooltip,
  Checkbox
} from '@mui/material';
import SearchIcon from '../../assets/icon-lupa.svg';
import iconclose from '../../assets/icon-close.svg';
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import './CSS/Templates.css';
import IconInfoRol from '../../assets/IconInfoRol.svg';
import infoicon from '../../assets/Icon-info.svg';
import UnabledSelectedCheck from "../../assets/UnabledSelectedCheck.svg";
import UnabledCheck from "../../assets/UnabledCheck.svg";

interface Template {
  id: number;
  name: string;
  message: string;
  creationDate: string;
  idRoom: number;
  concatenated: boolean;
  specialCharacters: boolean;
}

type MessageToken = string | {
  variable: string;
  assigned?: boolean;
};

interface Props {
  templates: Template[];
  value: string;
  onChange: (value: string) => void;
  onSelectTemplateId?: (id: number) => void;
  dynamicVariables?: string[];
}

const CHIP_STYLES = {
  unassignedDefaultBg: 'rgba(123, 53, 77, 0.7)',
  unassignedHoverBg: 'rgba(183, 146, 160, 0.95)',
  unassignedSelectedBg: '#C48098',

  assignedDefaultBg: 'rgba(162, 12, 64, 0.74)',
  assignedHoverBg: '#A20C40',

  unassignedBorder: 'rgba(173, 127, 142, 0.80)',
  selectedBorder: 'rgba(189, 109, 136, 0.80)',
  assignedBorder: 'rgba(167, 66, 98, 0.80)',

  hoverShadow: '0px 0px 12px #9D697C',
  selectedShadow: '0px 0px 12px #C17D91',
};

const parseMessage = (msg: string): MessageToken[] => {
  const parts = msg.split(/(\{[^{}]+\})/g);

  return parts
    .filter(part => part !== '')
    .map(part =>
      /^\{[^{}]+\}$/.test(part)
        ? {
          variable: part.slice(1, -1),
          assigned: false,
        }
        : part
    );
};

const serializeTokens = (tokens: MessageToken[]) => {
  return tokens
    .map(token =>
      typeof token === 'string'
        ? token
        : `{${token.variable}}`
    )
    .join('');
};

const TemplateViewer: React.FC<Props> = ({
  templates,
  value,
  onChange,
  onSelectTemplateId,
  dynamicVariables
}) => {
  const [tokens, setTokens] = useState<MessageToken[]>(parseMessage(value));
  const [chipAnchorEl, setChipAnchorEl] = useState<null | HTMLElement>(null);
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [chipSearch, setChipSearch] = useState('');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [searchText, setSearchText] = useState('');
  const [selectedId, setSelectedId] = useState<string>('');
  const [charLimitExceeded, setCharLimitExceeded] = useState(false);
  const [mensajeConcatenado, setMensajeConcatenado] = useState(false);
  const [caracterEspecial, setCaracterEspecial] = useState(false);

  const maxCharacters = mensajeConcatenado
    ? (caracterEspecial ? 201 : 459)
    : (caracterEspecial ? 70 : 160);

  const charactersPerMessage = caracterEspecial ? 67 : 153;

  const concatenatedMessages = Math.min(
    Math.ceil(serializeTokens(tokens).length / charactersPerMessage),
    3
  );

  const editableRef = useRef<HTMLDivElement>(null);

  const variables = dynamicVariables ?? [];

  const filteredTemplates = templates.filter(t =>
    t.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const filteredVars = variables.filter(v =>
    v.toLowerCase().includes(chipSearch.toLowerCase())
  );

  const closeChipDropdown = () => {
    setChipAnchorEl(null);
    setCurrentIndex(null);
    setChipSearch('');
  };

  const handleChipClick = (index: number, e: React.MouseEvent<HTMLElement>) => {
    setChipAnchorEl(e.currentTarget);
    setCurrentIndex(index);
    setChipSearch('');
  };

  const handleVariableReplace = (newVar: string) => {
    if (currentIndex === null) return;

    const newTokens = [...tokens];

    newTokens[currentIndex] = {
      variable: newVar,
      assigned: true,
    };

    setTokens(newTokens);
    closeChipDropdown();

    const updatedText = serializeTokens(newTokens);

    onChange(updatedText);
    setCharLimitExceeded(updatedText.length > maxCharacters);
  };

  const handleSelect = (id: string) => {
    setSelectedId(id);

    const template = templates.find(t => t.id === Number(id));

    if (template) {
      const parsed = parseMessage(template.message);

      const newMaxCharacters = template.concatenated
        ? (template.specialCharacters ? 201 : 459)
        : (template.specialCharacters ? 70 : 160);

      setTokens(parsed);
      onChange(template.message);
      onSelectTemplateId?.(template.id);

      setCharLimitExceeded(template.message.length > newMaxCharacters);

      setCaracterEspecial(template.specialCharacters);
      setMensajeConcatenado(template.concatenated);
    }

    setAnchorEl(null);
    setSearchText('');
  };

  const getChipSx = (token: { variable: string; assigned?: boolean }, isSelected: boolean) => {
    const assigned = !!token.assigned;

    if (isSelected && !assigned) {
      return {
        backgroundColor: CHIP_STYLES.unassignedSelectedBg,
        border: `1px solid ${CHIP_STYLES.selectedBorder}`,
        boxShadow: CHIP_STYLES.selectedShadow,
        '&:hover': {
          backgroundColor: CHIP_STYLES.unassignedSelectedBg,
          boxShadow: CHIP_STYLES.selectedShadow,
        },
      };
    }

    if (assigned) {
      return {
        backgroundColor: CHIP_STYLES.assignedDefaultBg,
        border: `1px solid ${CHIP_STYLES.assignedBorder}`,
        boxShadow: 'none',
        '&:hover': {
          backgroundColor: CHIP_STYLES.assignedHoverBg,
          boxShadow: CHIP_STYLES.hoverShadow,
        },
      };
    }

    return {
      backgroundColor: CHIP_STYLES.unassignedDefaultBg,
      border: `1px solid ${CHIP_STYLES.unassignedBorder}`,
      boxShadow: 'none',
      '&:hover': {
        backgroundColor: CHIP_STYLES.unassignedHoverBg,
        boxShadow: CHIP_STYLES.hoverShadow,
      },
    };
  };

  return (
    <Box sx={{
      display: 'flex', flexDirection: "column", alignItems: "flex-start", width: "100%",
      height: '100%', padding: '16px 0px 10px 0px', overflowY: 'auto', overflowX: 'hidden',
    }}>
      <Typography
        sx={{
          fontFamily: 'Poppins',
          fontWeight: 500,
          fontSize: '16px',
          mb: 1.5,
        }}
      >
        Seleccionar plantilla y editar variables según se requiera.
      </Typography>

      <Box sx={{ position: 'relative', mb: 2 }}>
        <TextField
          fullWidth
          placeholder="Seleccionar plantilla"
          value={templates.find(t => t.id.toString() === selectedId)?.name || ''}
          onClick={(e) => setAnchorEl(e.currentTarget)}
          InputProps={{
            readOnly: true,
            endAdornment: (
              <InputAdornment position="end">
                <ArrowDropDownIcon
                  style={{
                    color: "#A05B71",
                    transition: "transform 0.2s ease",
                    transform: Boolean(anchorEl) ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                />
              </InputAdornment>
            ),
          }}
          sx={{
            backgroundColor: '#FFFFFF',
            minWidth: '744px',
            maxWidth: '744px',
            borderRadius: '8px',
            fontFamily: 'Poppins',
            fontSize: '14px',
            border: '1px solid #786E71',
            height: '56px',
            cursor: 'pointer',
            '& .MuiInputBase-input': {
              cursor: 'pointer',
            },
            '& .MuiInputAdornment-root': {
              cursor: 'pointer',
            },
            "& input": {
              textAlign: "left",
              fontFamily: "Poppins",
              letterSpacing: "0px",
              color: "#786E71",
              opacity: 1,
              fontSize: "14px",
            },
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
        />

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => {
            setAnchorEl(null);
            setSearchText('');
          }}
          autoFocus={false}
          disableAutoFocusItem
          PaperProps={{
            style: {
              maxHeight: 300,
              width: anchorEl?.clientWidth,
            },
          }}
        >
          <Box sx={{ px: 2, py: 1 }}>
            <TextField
              placeholder="Buscar mensaje..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDownCapture={(e) => {
                e.stopPropagation();
              }}
              onKeyUpCapture={(e) => {
                e.stopPropagation();
              }}
              fullWidth
              size="small"
              autoFocus
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <img
                      src={SearchIcon}
                      alt="buscar"
                      style={{ width: 24, height: 24 }}
                    />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <img
                      src={iconclose}
                      alt="cerrar"
                      style={{ width: 24, height: 24, cursor: 'pointer' }}
                      onClick={() => setSearchText('')}
                    />
                  </InputAdornment>
                ),
              }}
              sx={{
                backgroundColor: "#FFFFFF",
                borderRadius: "8px",
                border: "1px solid #9B9295",
                mb: 1,

                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    border: "1px solid #9B9295",
                  },
                  "&:hover fieldset": {
                    border: "1px solid #9B9295",
                  },
                  "&.Mui-focused fieldset": {
                    border: "1px solid #9B9295",
                  },
                },

                "& .MuiInputBase-input": {
                  fontFamily: "Poppins !important",
                  fontSize: "14px",
                  color: "#574B4F",
                },
              }}
            />
          </Box>

          {filteredTemplates.length > 0 ? (
            filteredTemplates.map((template) => (
              <MenuItem
                key={template.id}
                onClick={() => handleSelect(template.id.toString())}
                sx={{
                  textAlign: "left",
                  fontFamily: "Poppins",
                  letterSpacing: "0px",
                  color: "#786E71",
                  opacity: 1,
                  fontSize: "14px",
                  lineHeight: "1.2",
                  marginLeft: "10px",
                }}
              >
                {template.name}
              </MenuItem>
            ))
          ) : (
            <Typography
              sx={{
                fontFamily: 'Poppins',
                fontSize: '14px',
                color: '#8F4D63',
                textAlign: 'center',
                py: 2,
                px: 2,
              }}
            >
              No se encontraron resultados
            </Typography>
          )}
        </Menu>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: "column", alignItems: "flex-start", width: "100%", gap: 0.8, }}>
        <Typography sx={{ fontFamily: 'Poppins', fontWeight: 500, fontSize: '16px', }}>
          Mensaje
        </Typography>

        {selectedId !== '' && (
          <Box className='templates-camp-preview' marginBottom={1}>
            <img src={IconInfoRol}
              alt="Alert"
              style={{ width: 24, height: 24 }}
            />
            <Typography className='templates-camp-preview-text'>
              El texto base no es editable; asigne únicamente la información requerida en cada variable.
            </Typography>
          </Box>)}

        <Box sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'stretch',
          padding: '16px 12px',
          width: '100%',
          border: '1px solid #9B9295',
          borderRadius: '6px', gap: '2px',
          minHeight: '100px',
          maxHeight: '158px',
          overflowY: 'auto', backgroundColor: '#F8F8F8'
        }}>
          <Box
            ref={editableRef}
            contentEditable={false}
            suppressContentEditableWarning
            sx={{
              display: 'block',
              fontFamily: 'Poppins',
              fontSize: '14px',
              color: '#4C5961',
              minHeight: '150px',
              maxHeight: '150px',
              whiteSpace: 'pre-wrap',
              overflowWrap: 'anywhere',
              outline: 'none',
              lineHeight: "2.2",
              overflow: 'hidden'
            }}
          >
            {tokens.map((token, index) =>
              typeof token === 'string' ? (
                <span key={index} style={{ whiteSpace: 'pre-wrap' }}>
                  {token}
                </span>
              ) : (
                <Box
                  key={index}
                  data-type="chip"
                  data-var={token.variable}
                  contentEditable={false}
                  onClick={(e) => handleChipClick(index, e)}
                  sx={{
                    ...getChipSx(token, currentIndex === index),
                    color: '#FFFFFF',
                    px: '8px',
                    py: '0px',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: 500,
                    fontFamily: 'Poppins',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    userSelect: 'none',
                    minHeight: '30px',
                    margin: '0 3px 6px 3px',
                    transition:
                      'background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.2s ease',
                  }}
                >
                  <span>{`{{${token.variable}}}`}</span>
                </Box>
              )
            )}
          </Box>
        </Box>

      </Box>

      <Popper
        open={Boolean(chipAnchorEl)}
        anchorEl={chipAnchorEl}
        placement="bottom-start"
        modifiers={[
          {
            name: 'offset',
            options: { offset: [0, 8] },
          },
        ]}
        style={{ zIndex: 1500 }}
      >
        <ClickAwayListener onClickAway={closeChipDropdown}>
          <Box className='templates-camp-variable-box'
            sx={{ maxWidth: '230px', maxHeight: '172px', minWidth: '230px' }}
          >
            <TextField
              placeholder="Buscar"
              size="small"
              fullWidth
              autoFocus
              value={chipSearch}
              onChange={(e) => setChipSearch(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <img
                      src={SearchIcon}
                      alt="buscar"
                      style={{ width: 24, height: 24 }}
                    />
                  </InputAdornment>
                ),
                endAdornment: chipSearch && (
                  <InputAdornment position="end">
                    <img
                      src={iconclose}
                      alt="cerrar"
                      style={{ width: 24, height: 24, cursor: 'pointer' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setChipSearch('');
                      }}
                    />
                  </InputAdornment>
                ),
              }}
              sx={{
                maxWidth: '214px',
                minWidth: '214px',
                maxHeight: '40px',
                minHeight: '40px',
                alignSelf: 'center',
                backgroundColor: '#FFFFFF',
                borderRadius: '8px',

                '& input': {
                  fontFamily: 'Poppins',
                  fontSize: '16px',
                },

                '& .MuiOutlinedInput-notchedOutline': {
                  border: '1px solid #9B9295 !important',
                },

                '&:hover .MuiOutlinedInput-notchedOutline': {
                  border: '1px solid #9B9295 !important',
                },

                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  border: '1px solid #9B9295 !important',
                },
              }}
            />
            <Box sx={{ display: 'flex', flexDirection: "column", alignItems: "flex-start", maxHeight: '132px', overflowY: 'auto', width: '100%' }}>
              {filteredVars.map((variable, index) => (

                <MenuItem
                  key={index}
                  onClick={() => handleVariableReplace(variable)}
                  sx={{
                    width: '100%',
                    fontFamily: 'Poppins',
                    fontSize: '14px',
                    color: '#786E71',
                    padding: '8px 0px 8px 16px',
                    height: '34px',
                    '&:hover': {
                      backgroundColor: '#F2EBED',
                    },
                  }}
                >
                  {variable}
                </MenuItem>


              ))}

              {filteredVars.length === 0 && (
                <Typography
                  sx={{
                    px: 2,
                    py: 1,
                    color: '#8F4D63',
                    fontSize: '13px',
                    fontFamily: 'Poppins', alignSelf: 'center',
                  }}
                >
                  Sin resultados
                </Typography>
              )}
            </Box>
          </Box>
        </ClickAwayListener>
      </Popper>
      <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '3px', justifyContent: 'space-between', width: '100%', }}>
        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '3px', mt: 0.6 }}>
          <Typography sx={{ fontFamily: 'Poppins', fontSize: '10px', color: selectedId !== '' ? '#8F4D63' : '#574B4FCC', paddingLeft: '8px' }}>
            {serializeTokens(tokens).length}/{maxCharacters}
          </Typography>
          {selectedId === '' && (
            <Typography sx={{ fontFamily: 'Poppins', color: '#574B4FCC', fontSize: '10px' }}>
              caracteres para que el mensaje se realice en un sólo envío.
            </Typography>)}
        </Box>
        {selectedId !== '' && mensajeConcatenado && (
          <Typography sx={{
            fontFamily: 'Poppins', fontSize: '10px', fontWeight: 400, lineHeight: 'normal', textAlign: 'right',
            color: '#8F4D63', whiteSpace: 'nowrap', mr: 1
          }}>
            Mensajes concatenados: {concatenatedMessages}/3
          </Typography>)}

      </Box>

      {selectedId !== '' && (
        <Box sx={{ display: 'flex', alignItems: 'flex-Start', alignSelf: 'stretch', flexDirection: 'column', gap: '6px', mt: 2, paddingLeft: '3px' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Checkbox disabled checked={mensajeConcatenado}
              icon={
                <img src={UnabledCheck} alt="UnChecked" style={{ width: 20, height: 20 }} />
              }
              checkedIcon={
                <img src={UnabledSelectedCheck} alt="Checked" style={{ width: 20, height: 20 }} />
              }
              sx={{
                p: 0.5,
                color: "#8A8185",
                "&.Mui-checked": { color: "#8F4D63" },
              }}
            />
            <Typography className='templates-text' sx={{ color: mensajeConcatenado ? '#B9A0A8' : '#B8B8B8' }}>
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
            <Checkbox disabled checked={caracterEspecial}
              icon={
                <img src={UnabledCheck} alt="UnChecked" style={{ width: 20, height: 20, }} />
              }
              checkedIcon={
                <img src={UnabledSelectedCheck} alt="Checked" style={{ width: 20, height: 20 }} />
              }
              sx={{
                p: 0.5,
                color: "#8A8185",
                "&.Mui-checked": { color: "#8F4D63" },
              }}
            />
            <Typography className='templates-text' sx={{ color: caracterEspecial ? '#B9A0A8' : '#B8B8B8' }}>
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
        </Box>)}
    </Box>
  );
};

export default TemplateViewer;