import React, { useEffect, useRef, useState } from 'react';
import { Box, Typography, Button, Modal, IconButton, Tooltip, Divider } from '@mui/material';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import SecondaryButton from './SecondaryButton';
import infoicon from '../../assets/Icon-info.svg';
import IconCloseRedN from "../../assets/IconCloseRedN.svg";
import './CSS/Templates.css';
import IconCloseModal from "../../assets/IconCloseModal.svg";
import redInfoIconOne from '../../assets/redInfoIconOne.svg';

interface Props {
  variables: string[];
  value: string;
  onChange: (value: string) => void;
  allowConcatenation: boolean;
  allowSpecialCharacters: boolean;
  onPreview?: (value: string) => void;
  sampleData?: Record<string, string>;
}

const CHIP_STYLES = {
  // Ya asignada
  assignedDefaultBg: 'rgba(162, 12, 64, 0.74)',
  assignedHoverBg: '#A20C40',
  assignedBorder: 'rgba(167, 66, 98, 0.80)',
  hoverShadow: '0px 0px 12px #9D697C',
};

const DynamicCampaignText: React.FC<Props> = ({
  variables,
  value,
  onChange,
  allowConcatenation = false,
  allowSpecialCharacters = false,
  onPreview,
  sampleData,
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const isSyncingRef = useRef(false);
  const isComposingRef = useRef(false);

  const [openPreview, setOpenPreview] = useState(false);
  const [previewMessage, setPreviewMessage] = useState('');
  const [isTypingLimitExceeded, setIsTypingLimitExceeded] = useState(false);
  const [isPasteLimitExceeded, setIsPasteLimitExceeded] = useState(false);

  const maxLength = allowSpecialCharacters
    ? (allowConcatenation ? 201 : 70)
    : (allowConcatenation ? 459 : 160);

  const previousMaxLengthRef = useRef(maxLength);
  const previousAllowSpecialCharactersRef = useRef(allowSpecialCharacters);

  const charactersPerMessage = allowSpecialCharacters ? 67 : 153;

  const concatenatedMessages = Math.min(
    Math.ceil(value.length / charactersPerMessage),
    3
  );

  const sanitizeText = (input: string) => {
    // Normalizar acentos para evitar caracteres Unicode descompuestos
    const normalizedInput = input.normalize('NFC');

    if (allowSpecialCharacters) {
      return normalizedInput.replace(
        /[^\p{L}\p{M}0-9\s()[\]{}\/\\\-_.:;'"!¡?¿@+−×÷=≠<>%$&]/gu,
        ''
      );
    }

    return normalizedInput.replace(
      /[^A-Za-z0-9\s.,$:\/]/g,
      ''
    );
  };

  const createChip = (label: string): HTMLElement => {
    const span = document.createElement('span');

    span.dataset.value = label;
    span.contentEditable = 'false';

    span.style.display = 'inline-flex';
    span.style.alignItems = 'center';
    //span.style.justifyContent = 'space-between';
    span.style.justifyContent = 'center';

    span.style.background = CHIP_STYLES.assignedDefaultBg;
    span.style.border = `1px solid ${CHIP_STYLES.assignedBorder}`;
    span.style.color = '#FFFFFF';
    span.style.borderRadius = '6px';
    span.style.padding = '0 8px';
    span.style.margin = '0 3px 6px 3px';
    span.style.minHeight = '30px';
    span.style.fontFamily = 'Poppins';
    span.style.fontSize = '14px';
    span.style.fontWeight = '500';
    span.style.cursor = 'pointer';
    span.style.userSelect = 'none';
    span.style.transition =
      'background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.2s ease';

    const textWrapper = document.createElement('span');
    textWrapper.style.display = 'inline-flex';
    textWrapper.style.alignItems = 'center';

    const left = document.createElement('span');
    left.textContent = '{{';
    left.contentEditable = 'false';

    const labelNode = document.createElement('span');
    labelNode.textContent = label;
    labelNode.contentEditable = 'false';
    labelNode.style.minWidth = '28px';
    labelNode.style.textAlign = 'center';

    const right = document.createElement('span');
    right.textContent = '}}';
    right.contentEditable = 'false';

    textWrapper.append(left, labelNode, right);
    span.append(textWrapper);

    span.addEventListener('mouseenter', () => {
      span.style.background = CHIP_STYLES.assignedHoverBg;
      span.style.boxShadow = CHIP_STYLES.hoverShadow;
    });

    span.addEventListener('mouseleave', () => {
      span.style.background = CHIP_STYLES.assignedDefaultBg;
      span.style.boxShadow = 'none';
    });

    return span;
  };

  const renderVisualMessage = (raw: string) => {
    if (!editorRef.current) return;

    const editor = editorRef.current;
    editor.innerHTML = '';

    const variableRegex = /\{(.*?)\}/g;
    let lastIndex = 0;
    let match;

    while ((match = variableRegex.exec(raw)) !== null) {
      const textBefore = raw.slice(lastIndex, match.index);
      if (textBefore) {
        editor.appendChild(document.createTextNode(textBefore));
      }

      const span = createChip(match[1]);
      editor.appendChild(span);

      const nextCharacter = raw[variableRegex.lastIndex];

      if (nextCharacter && !/\s/.test(nextCharacter)) {
        editor.appendChild(document.createTextNode('\u00A0'));
      }

      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < raw.length) {
      editor.appendChild(document.createTextNode(raw.slice(lastIndex)));
    }
  };


  const trimMessageToLimit = (message: string, limit: number) => {
    const tokens = message.match(/\{[^{}]*\}|[^{}]+/g) || [];

    let result = '';
    let currentLength = 0;

    for (const token of tokens) {
      // Los chips se conservan completos o se eliminan completos
      const isVariable = /^\{[^{}]*\}$/.test(token);

      if (isVariable) {
        if (currentLength + token.length > limit) {
          break;
        }

        result += token;
        currentLength += token.length;
        continue;
      }

      const remaining = limit - currentLength;

      if (remaining <= 0) break;

      const textToAdd = token.slice(0, remaining);

      result += textToAdd;
      currentLength += textToAdd.length;

      if (textToAdd.length < token.length) {
        break;
      }
    }

    return result;
  };


  const updateRawText = (isTyping = false) => {
    if (!editorRef.current) return;

    const childNodes = Array.from(editorRef.current.childNodes);
    let text = '';

    childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        // Sanitizar únicamente el texto escrito
        text += sanitizeText(node.textContent ?? '');
        return;
      }

      if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as HTMLElement;

        if (el.getAttribute('contenteditable') === 'false') {
          // Conservar las variables completas
          const variableName = el.dataset.value || '';
          text += `{${variableName}}`;
        }
      }
    });

    setIsTypingLimitExceeded(
      allowConcatenation && isTyping && text.length >= maxLength
    );

    if (text.length < maxLength) {
      setIsTypingLimitExceeded(false);
      setIsPasteLimitExceeded(false);
    }

    const limitedText = trimMessageToLimit(text, maxLength);

    if (text !== limitedText || editorRef.current.innerText !== text) {
      isSyncingRef.current = true;
      onChange(limitedText);
      renderVisualMessage(limitedText);
      placeCaretAtEnd();
      isSyncingRef.current = false;
      return;
    }

    onChange(limitedText);
  };


  const placeCaretAtEnd = () => {
    if (!editorRef.current) return;

    const range = document.createRange();
    const selection = window.getSelection();

    range.selectNodeContents(editorRef.current);
    range.collapse(false);

    selection?.removeAllRanges();
    selection?.addRange(range);
  };



  const handleInsertVariable = (variable: string) => {
    if (!editorRef.current) return;

    const editor = editorRef.current;
    const chip = createChip(variable);

    const currentText = value;
    const variableText = `{${variable}}`;

    const selection = window.getSelection();

    const selectedTextLength =
      selection && !selection.isCollapsed
        ? selection.toString().length
        : 0;

    const availableLength =
      maxLength - (currentText.length - selectedTextLength);

    if (variableText.length > availableLength) return;

    let range: Range;

    if (selection && selection.rangeCount > 0) {
      const currentRange = selection.getRangeAt(0);

      if (editor.contains(currentRange.commonAncestorContainer)) {
        range = currentRange.cloneRange();
      } else {
        range = document.createRange();
        range.selectNodeContents(editor);
        range.collapse(false);
      }
    } else {
      range = document.createRange();
      range.selectNodeContents(editor);
      range.collapse(false);
    }

    // Evitar insertar dentro de otro chip.
    let node: Node | null = range.startContainer;

    while (node && node !== editor) {
      if (
        node.nodeType === Node.ELEMENT_NODE &&
        (node as HTMLElement).getAttribute('contenteditable') === 'false'
      ) {
        range.setStartAfter(node);
        range.collapse(true);
        break;
      }

      node = node.parentNode;
    }

    range.deleteContents();

    const needsSpaceBefore =
      range.startContainer.nodeType === Node.TEXT_NODE &&
        range.startOffset > 0
        ? !/\s$/.test(range.startContainer.textContent || '')
        : true;

    const fragment = document.createDocumentFragment();

    if (needsSpaceBefore) {
      fragment.appendChild(document.createTextNode('\u00A0'));
    }

    fragment.appendChild(chip);

    const spaceAfter = document.createTextNode('\u00A0');
    fragment.appendChild(spaceAfter);

    range.insertNode(fragment);

    range.setStartAfter(spaceAfter);
    range.collapse(true);

    selection?.removeAllRanges();
    selection?.addRange(range);

    updateRawText();
  };



  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const variable = e.dataTransfer.getData('text/plain');

    if (!variable) return;

    handleInsertVariable(variable);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleBeforeInput = (e: React.FormEvent<HTMLDivElement>) => {
    const event = e.nativeEvent as InputEvent;

    if (
      event.inputType.startsWith('delete') ||
      event.inputType === 'historyUndo' ||
      event.inputType === 'historyRedo'
    ) {
      setIsTypingLimitExceeded(false);
      setIsPasteLimitExceeded(false);
      return;
    }

    setIsPasteLimitExceeded(false);

    const input = event.data;

    if (!input || input.startsWith('{')) return;

    const selection = window.getSelection();

    const selectedTextLength =
      selection && !selection.isCollapsed
        ? selection.toString().length
        : 0;

    const resultingLength =
      value.length - selectedTextLength + input.length;

    if (resultingLength > maxLength) {
      e.preventDefault();
    }
  };

  const handleCompositionStart = () => {
    isComposingRef.current = true;
  };

  const handleCompositionEnd = () => {
    isComposingRef.current = false;

    // Validar el texto una vez terminada la composición
    updateRawText(true);
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    setIsTypingLimitExceeded(false);
    setIsPasteLimitExceeded(false);

    e.preventDefault();

    const pastedText = e.clipboardData.getData('text/plain');
    const sanitizedText = sanitizeText(pastedText);

    if (!sanitizedText) return;

    const selection = window.getSelection();

    if (!selection || selection.rangeCount === 0) return;

    const range = selection.getRangeAt(0);

    if (!editorRef.current?.contains(range.commonAncestorContainer)) {
      return;
    }

    const selectedTextLength = selection.isCollapsed
      ? 0
      : selection.toString().length;

    const availableLength = Math.max(
      0,
      maxLength - (value.length - selectedTextLength)
    );

    // Detectar si el texto pegado supera el espacio disponible
    setIsPasteLimitExceeded(sanitizedText.length > availableLength);

    const textToInsert = sanitizedText.slice(0, availableLength);

    if (!textToInsert) return;

    range.deleteContents();

    const textNode = document.createTextNode(textToInsert);
    range.insertNode(textNode);

    range.setStartAfter(textNode);
    range.setEndAfter(textNode);

    selection.removeAllRanges();
    selection.addRange(range);

    updateRawText();
  };


  const buildPreviewMessage = () => {
    if (!value || !value.trim()) return '';

    if (!sampleData || Object.keys(sampleData).length === 0) {
      return value;
    }

    let result = value;

    Object.entries(sampleData).forEach(([colName, colValue]) => {
      const token = `{${colName}}`;
      result = result.split(token).join(colValue ?? '');
    });

    return result;
  };

  const handlePreviewClick = () => {
    const preview = buildPreviewMessage();

    if (!preview || preview.trim() === '') return;

    setPreviewMessage(preview);
    setOpenPreview(true);

    if (onPreview) {
      onPreview(preview);
    }
  };

  useEffect(() => {
    if (!editorRef.current) return;
    if (isSyncingRef.current) return;

    if (document.activeElement === editorRef.current) return;

    isSyncingRef.current = true;
    renderVisualMessage(value || '');
    isSyncingRef.current = false;
  }, [value]);

  useEffect(() => {
    const limitChanged = previousMaxLengthRef.current !== maxLength;
    const specialCharactersDisabled =
      previousAllowSpecialCharactersRef.current && !allowSpecialCharacters;

    previousMaxLengthRef.current = maxLength;
    previousAllowSpecialCharactersRef.current = allowSpecialCharacters;

    if (!limitChanged) return;

    let currentMessage = value || '';

    // Si se desactivó el checkbox, limpiar los caracteres no permitidos
    if (specialCharactersDisabled) {
      const tokens = currentMessage.match(/\{[^{}]*\}|[^{}]+/g) || [];

      currentMessage = tokens
        .map((token) => {
          // Conservar las variables insertadas como chips
          if (/^\{[^{}]*\}$/.test(token)) {
            return token;
          }

          return sanitizeText(token);
        })
        .join('');
    }

    // Aplicar también el nuevo límite de caracteres
    const trimmedMessage = trimMessageToLimit(currentMessage, maxLength);

    if (trimmedMessage !== value) {
      onChange(trimmedMessage);
    }

    setIsTypingLimitExceeded(false);
    setIsPasteLimitExceeded(false);

  }, [maxLength, allowSpecialCharacters, value]);


  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 2,
        width: '100%',
        paddingTop: '12px',
        height: '350px',
      }}
    >
      <Typography
        sx={{
          fontFamily: 'Poppins',
          fontSize: '18px',
          color: '#330F1B',
          fontWeight: 600,
        }}
      >
        Escribir mensaje y agregar variables según se requiera.
      </Typography>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '4px', }}>
          <Typography className='templates-camp-text'>
            Mensaje
          </Typography>

          <Box sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'stretch',
            padding: '16px 12px',
            minWidth: '528px',
            maxWidth: '528px',
            border: '1px solid #9B9295',
            minHeight: '130px',
            maxHeight: '130px',
            borderRadius: '6px', gap: '2px',
            backgroundColor: '#fff'
          }}>
            <Box
              component="div"
              contentEditable
              ref={editorRef}
              dir="ltr"
              style={{ textAlign: 'left' }}
              onInput={() => { if (!isComposingRef.current) { updateRawText(true); } }}
              onCompositionStart={handleCompositionStart}
              onCompositionEnd={handleCompositionEnd}
              onPaste={handlePaste}
              onDragEnter={(e) => {
                e.preventDefault();
              }}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onBeforeInput={handleBeforeInput}
              suppressContentEditableWarning
              sx={{
                direction: 'ltr',
                unicodeBidi: 'plaintext',
                position: 'relative',
                display: 'block',
                minHeight: '93px',
                maxHeight: '93px',
                fontFamily: 'Poppins',
                fontSize: '14px',
                width: '500px',
                lineHeight: 'normal',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                outline: 'none',
                overflowY: 'auto',
                '&:empty::before': {
                  content: '"Escriba aquí su mensaje"',
                  color: '#999999',
                  opacity: 0.7,
                  position: 'absolute',
                  pointerEvents: 'none',
                  fontFamily: 'Poppins',
                  fontSize: '14px',
                },
              }}
            />
            {allowSpecialCharacters ? (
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
                  src={value.length >= maxLength ? redInfoIconOne : infoicon}
                  alt="info"
                  style={{ width: 24, height: 24, }}
                />

              </Tooltip>


            ) : (
              <Tooltip
                title={
                  <Box
                    sx={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '8px',
                      boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)',
                      padding: '8px 12px',
                      fontFamily: 'Poppins',
                      fontSize: '14px',
                      color: '#574B4F',
                      whiteSpace: 'pre-line',
                      borderColor: '#00131F3D',
                      transform: "translate(-4px, -25px)",
                      borderStyle: 'solid',
                      borderWidth: '1px',
                    }}
                  >
                    <>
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
                    </>
                  </Box>
                }
                placement="bottom-end"
                componentsProps={{
                  tooltip: {
                    sx: {
                      backgroundColor: 'transparent',
                    },
                  },
                }}
              >
                <img
                  src={value.length >= maxLength ? redInfoIconOne : infoicon}
                  alt="info"
                  style={{ width: 24, height: 24, }}
                />

              </Tooltip>
            )}
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '6px', }}>
            <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '3px', justifyContent: 'space-between', width: '100%', }}>
              <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '3px' }}>
                <Typography variant="caption"
                  sx={{
                    fontFamily: 'Poppins',
                    color: value.length > 0 ? '#8F4D63' : '#9E9E9E',
                  }}
                >
                  {value.length}/{maxLength}
                </Typography>

                {!allowConcatenation && !value && (
                  <Typography
                    variant="caption"
                    sx={{
                      fontFamily: 'Poppins',
                      color: '#9E9E9E',
                    }}
                  >
                    caracteres para que el mensaje se realice en un sólo envío.
                  </Typography>)}

                {!allowConcatenation && value.length >= maxLength && (
                  <Box sx={{ display: 'flex', padding: '4px 8px', alignItems: 'center', borderRadius: '4px', backgroundColor: '#F2E9EC', ml: 1 }}>
                    <Typography variant="caption" sx={{ fontFamily: 'Poppins', color: '#60293C', fontSize: '10px', fontWeight: 500, lineHeight: 'normal' }}>
                      Se alcanzó el límite de caracteres, active concatenación.
                    </Typography>
                  </Box>)}

                {allowConcatenation && isTypingLimitExceeded && (
                  <Box sx={{ display: 'flex', padding: '4px 8px', alignItems: 'center', borderRadius: '4px', backgroundColor: '#F2E9EC', ml: 1 }}>
                    <Typography variant="caption" sx={{ fontFamily: 'Poppins', color: '#60293C', fontSize: '10px', fontWeight: 500, lineHeight: 'normal' }}>
                      Límite de caracteres excedido.
                    </Typography>
                  </Box>)}

                {value.length >= maxLength - 30 &&
                  value.length < maxLength &&
                  !isTypingLimitExceeded &&
                  !isPasteLimitExceeded && (
                    <Box sx={{ display: 'flex', padding: '4px 8px', alignItems: 'center', borderRadius: '4px', backgroundColor: '#F2E9EC', ml: 0.5 }}>
                      <Typography variant="caption" sx={{ fontFamily: 'Poppins', color: '#60293C', fontSize: '10px', fontWeight: 500, lineHeight: 'normal', whiteSpace: 'pre-line' }}>
                        Límite de caracteres próximo. Acorta el texto para
                        asegurar que las variables se carguen correctamente.
                      </Typography>
                    </Box>)}

              </Box>
              {allowConcatenation && (
                <Typography sx={{
                  fontFamily: 'Poppins', fontSize: '12px', fontWeight: 400, lineHeight: 'normal', textAlign: 'right',
                  color: value.length > 0 ? '#8F4D63' : '#9E9E9E', whiteSpace: 'nowrap',
                }}>
                  Mensajes concatenados: {concatenatedMessages}/3
                </Typography>)}

            </Box>

            {isPasteLimitExceeded && (
              <Box sx={{ display: 'flex', padding: '4px 8px', alignItems: 'center', borderRadius: '4px', backgroundColor: '#F2E9EC' }}>
                <Typography variant="caption" sx={{ fontFamily: 'Poppins', color: '#60293C', fontSize: '10px', fontWeight: 500, lineHeight: 'normal' }}>
                  Límite de caracteres excedido. El texto pegado fue truncado.
                </Typography>
              </Box>)}

          </Box>

          <Box sx={{ display: 'flex', alignSelf: 'flex-end', }}>
            <SecondaryButton
              text="Visualizar"
              onClick={handlePreviewClick}
              disabled={!value}
            />
          </Box>
          <Divider sx={{ mt: 1.2 }} />
        </Box>

        <Box
          sx={{
            width: '100%',
            height: '100%',
            overflowY: 'auto',
            overflowX: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            paddingLeft: '24px',
          }}
        >
          <Typography
            sx={{
              fontFamily: 'Poppins',
              fontWeight: 600,
              fontSize: '14px',
              color: '#330F1B',
              mb: 1.5,
              alignSelf: 'flex-start',
            }}
          >
            Variables
          </Typography>

          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignSelf: 'flex-start',
              width: '192px',
              gap: 1,
              overflowX: 'hidden',
              overflowY: 'auto'
            }}
          >
            {variables.map((variable, i) => (
              <Button
                key={i}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', variable);
                  e.dataTransfer.effectAllowed = 'copy';
                }}
                onClick={() => handleInsertVariable(variable)}
                sx={{
                  justifyContent: 'space-between',
                  width: '192px',
                  height: '40px',
                  border: '1px solid #8F4D63',
                  backgroundColor: '#FAF5F6',
                  color: '#8F4D63',
                  fontFamily: 'Poppins',
                  textTransform: 'none',
                  borderRadius: '4px',
                  fontSize: '14px',
                  padding: '6px 12px',
                  '&:hover': {
                    backgroundColor: '#FAF5F6',
                    borderColor: '#8F4D63',
                  },
                }}
                endIcon={
                  <DragIndicatorIcon
                    sx={{
                      fontSize: '18px',
                      color: '#576771',
                      cursor: 'grab',
                      width: '24px',
                      height: '24px',
                    }}
                  />
                }
              >
                <Typography
                  sx={{
                    fontFamily: 'Poppins',
                    fontSize: '16px',
                    color: '#8F4D63',
                    maxWidth: '100px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {variable.length > 14 ? `${variable.slice(0, 14)}...` : variable}
                </Typography>
              </Button>
            ))}
          </Box>
        </Box>
      </Box>

      <Modal open={openPreview} onClose={() => setOpenPreview(false)}>
        <Box
          sx={{
            width: '556px', height: '417px',
            backgroundColor: 'white',
            borderRadius: 2,
            p: 3,
            mx: 'auto',
            my: '10%',
            fontFamily: 'Poppins',
            outline: 'none',
          }}
        >
          <Typography fontWeight="500" fontSize="18px" fontFamily="Poppins" color="#330F1B" mb={2}>
            Vista previa del mensaje
          </Typography>
          <IconButton onClick={() => setOpenPreview(false)} sx={{ position: 'absolute', marginTop: '-58px', marginLeft: '484px' }}>
            <img
              src={IconCloseModal}
              alt="x"
              width="24"
              height="24"
            />
          </IconButton>

          <Divider sx={{ width: 'calc(100% + 64px)', marginLeft: '-32px', mb: 2 }} />

          <Box sx={{
            backgroundColor: '#F2EBEDCC', borderRadius: 2, padding: 2, width: '508px', height: '300px',

            border: " 2px solid #C6BFC299", maxHeight: '300px',
          }}>
            <Typography fontSize="15px" color="#3A3A3A" fontFamily="Poppins" fontWeight="500"
              sx={{
                whiteSpace: 'pre-wrap',
                overflowWrap: 'anywhere',
                wordBreak: 'break-word',
              }}>
              {previewMessage}
            </Typography>

          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default DynamicCampaignText;