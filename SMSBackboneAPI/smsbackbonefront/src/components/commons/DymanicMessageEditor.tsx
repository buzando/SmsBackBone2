import React, { useRef, useEffect, useState } from 'react';
import { Box, Typography, Tooltip, IconButton } from '@mui/material';
import Buttonicon from './MainButtonIcon';
import IconCloseRedN from "../../assets/IconCloseRedN.svg";
import infoicon from '../../assets/Icon-info.svg';
import redInfoIconOne from '../../assets/redInfoIconOne.svg';

interface Props {
  onChange?: (text: string) => void;
  initialMessage?: string;
  mensajeConcatenado?: boolean;
  caracterEspecial?: boolean;
}

//const maxCharactersRef.current = 160; borrao temporalmente
const MAX_CHIPS = 7;
const VARIABLE_PLACEHOLDER = 'Variable';

const CHIP_STYLES = {
  // Sin asignar
  unassignedDefaultBg: 'rgba(123, 53, 77, 0.50)',
  unassignedHoverBg: 'rgba(183, 146, 160, 0.90)',
  unassignedSelectedBg: '#C48098',

  // Asignada
  assignedDefaultBg: 'rgba(162, 12, 64, 0.74)',
  assignedHoverBg: '#A20C40',

  // Bordes
  unassignedBorder: 'rgba(173, 127, 142, 0.80)',
  selectedBorder: 'rgba(189, 109, 136, 0.80)',
  assignedBorder: 'rgba(167, 66, 98, 0.80)',

  // Sombras
  hoverShadow: '0px 0px 12px #9D697C',
  selectedShadow: '0px 0px 12px #C17D91',
};

//const ALLOWED_EDITOR_WHITELIST = /^[a-zA-Z0-9.,:\/$\s{}]+$/;
//const CLEAN_EDITOR = /[^\p{L}0-9\.,:\/\$\s{}]/gu;
const ALLOWED_VAR = /[^A-Za-z0-9_]/g;


const DynamicMessageEditor: React.FC<Props> = ({ onChange, initialMessage, mensajeConcatenado = false, caracterEspecial = false }) => {

  const maxCharacters = caracterEspecial
    ? (mensajeConcatenado ? 201 : 70)
    : (mensajeConcatenado ? 459 : 160);

  const maxCharactersRef = useRef(maxCharacters);
  maxCharactersRef.current = maxCharacters;

  const allowedEditorRegex = caracterEspecial
    ? /^[\p{L}0-9(){}\[\]\/\\\-_.:;"!¡?¿@+−×÷=≠<>%$&\s]+$/u
    : /^[a-zA-Z0-9.,:\/$\s{}]+$/;

  const cleanEditorRegex = caracterEspecial
    ? /[^\p{L}0-9(){}\[\]\/\\\-_.:;"!¡?¿@+−×÷=≠<>%$&\s]/gu
    : /[^a-zA-Z0-9.,:\/$\s{}]/g;

  const editorRef = useRef<HTMLDivElement>(null);
  const savedSelection = useRef<Range | null>(null);
  const didInitFromInitial = useRef(false);

  const [charCount, setCharCount] = useState(0);
  const [chipsCount, setChipsCount] = useState(0);

  const [pasteExceededLimit, setPasteExceededLimit] = useState(false);


  function sanitizeEditor(text: string) {
    return text.replace(cleanEditorRegex, '');
  }

  function sanitizeVar(text: string) {
    return text.replace(ALLOWED_VAR, '');
  }

  function getClosestChip(node: Node | null, root?: HTMLElement | null): HTMLElement | null {
    while (node && node !== root) {
      const el = node as HTMLElement;

      if (el?.getAttribute && el.getAttribute('data-chip') === 'true') {
        return el;
      }

      node = node.parentNode as Node | null;
    }

    return null;
  }

  function isAssignedChip(center: HTMLElement | null) {
    const value = (center?.textContent || '').trim();
    return value.length > 0 && value !== VARIABLE_PLACEHOLDER;
  }

  function setCloseVisibility(
    closeWrapper: HTMLElement | null,
    center: HTMLElement,
    visible: boolean
  ) {
    if (!closeWrapper) return;

    const hasText = (center.textContent || '').trim().length > 0;

    if (!hasText) {
      closeWrapper.style.display = 'none';
      return;
    }

    closeWrapper.style.display = 'inline-flex';
    closeWrapper.style.opacity = visible ? '1' : '0';
    closeWrapper.style.visibility = visible ? 'visible' : 'hidden';
    closeWrapper.style.pointerEvents = visible ? 'auto' : 'none';
  }

  function applyChipVisualState(
    chip: HTMLElement,
    center: HTMLElement,
    closeWrapper: HTMLElement | null,
    state: 'default' | 'hover' | 'selected'
  ) {
    const assigned = isAssignedChip(center);

    chip.style.borderRadius = '6px';
    chip.style.borderStyle = 'solid';
    chip.style.borderWidth = '1px';

    // La X aparece solo en hover, aunque sea {{Variable}}
    //setCloseVisibility(closeWrapper, center, state === 'hover');
    //Se muestra siempre con texto
    const hasText = (center.textContent || '').trim().length > 0;
    setCloseVisibility(closeWrapper, center, hasText);


    // Selected / por asignar
    if (state === 'selected' && !assigned) {
      chip.style.background = CHIP_STYLES.unassignedSelectedBg;
      chip.style.borderColor = CHIP_STYLES.selectedBorder;
      chip.style.boxShadow = CHIP_STYLES.selectedShadow;
      return;
    }

    // Asignada
    if (assigned) {
      chip.style.background =
        state === 'hover'
          ? CHIP_STYLES.assignedHoverBg
          : CHIP_STYLES.assignedDefaultBg;

      chip.style.borderColor = CHIP_STYLES.assignedBorder;
      chip.style.boxShadow = state === 'hover' ? CHIP_STYLES.hoverShadow : 'none';
      return;
    }

    // Sin asignar
    chip.style.background =
      state === 'hover'
        ? CHIP_STYLES.unassignedHoverBg
        : CHIP_STYLES.unassignedDefaultBg;

    chip.style.borderColor = CHIP_STYLES.unassignedBorder;
    chip.style.boxShadow = state === 'hover' ? CHIP_STYLES.hoverShadow : 'none';
  }

  function getSerializedLength() {
    if (!editorRef.current) return 0;

    let count = 0;

    editorRef.current.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        count += (node.textContent || '').length;
        return;
      }

      if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as HTMLElement;

        if (el.getAttribute('data-chip') === 'true') {
          const center = el.querySelector('[data-chip-text]') as HTMLElement | null;
          const inner = (center?.textContent || VARIABLE_PLACEHOLDER).trim();

          count += (`{${inner}}`).length;
          return;
        }

        count += (el.textContent || '').length;
      }
    });

    return count;
  }


  function truncateEditorToLimit(maxCharacters: number) {
    const editor = editorRef.current;

    if (!editor) return;

    let remaining = maxCharacters;

    // Elimina únicamente los nodos posteriores al nodo indicado.
    const removeFollowingSiblings = (node: Node) => {
      let current: Node | null = node.nextSibling;

      while (current) {
        const next: Node | null = current.nextSibling;
        current.parentNode?.removeChild(current);
        current = next;
      }
    };

    // Elimina el nodo indicado y todos los posteriores.
    const removeFrom = (node: Node) => {
      removeFollowingSiblings(node);
      node.parentNode?.removeChild(node);
    };

    const nodes = Array.from(editor.childNodes);

    for (const node of nodes) {

      // Texto normal
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent || '';

        if (text.length > remaining) {
          // Conservamos el nodo y recortamos su contenido.
          node.textContent = text.slice(0, remaining);

          // Eliminamos únicamente lo que viene después.
          removeFollowingSiblings(node);
          break;
        }

        remaining -= text.length;
        continue;
      }

      // Elementos HTML
      if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node as HTMLElement;

        // Chip o variable
        if (element.getAttribute('data-chip') === 'true') {
          const center = element.querySelector(
            '[data-chip-text]'
          ) as HTMLElement | null;

          const inner = sanitizeVar(
            (center?.textContent || VARIABLE_PLACEHOLDER).trim()
          );

          const chipLength = `{${inner}}`.length;

          // Si el chip no cabe, se elimina junto con lo posterior.
          if (chipLength > remaining) {
            removeFrom(node);
            break;
          }

          remaining -= chipLength;
          continue;
        }

        // Cualquier otro elemento
        const text = element.textContent || '';

        if (text.length > remaining) {
          element.textContent = text.slice(0, remaining);
          removeFollowingSiblings(node);
          break;
        }

        remaining -= text.length;
      }
    }
  }


  function updateRawMessage() {
    if (!editorRef.current) return;

    let finalText = '';
    let count = 0;

    const chips = editorRef.current.querySelectorAll('[data-chip="true"]');
    setChipsCount(chips.length);

    editorRef.current.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent || '';
        finalText += text;
        count += text.length;
        return;
      }

      if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as HTMLElement;

        if (el.getAttribute('data-chip') === 'true') {
          const center = el.querySelector('[data-chip-text]') as HTMLElement | null;
          const inner = (center?.textContent || VARIABLE_PLACEHOLDER).trim();
          const val = `{${sanitizeVar(inner)}}`;

          finalText += val;
          count += val.length;
          return;
        }

        const text = el.textContent || '';
        finalText += text;
        count += text.length;
      }
    });

    setCharCount(Math.min(count, maxCharactersRef.current));
    onChange?.(finalText);
  }

  function createChipElement(initialValue = VARIABLE_PLACEHOLDER, isNew = false) {
    const chip = document.createElement('span');
    chip.setAttribute('data-chip', 'true');
    chip.contentEditable = 'false';

    chip.style.display = 'inline-flex';
    chip.style.alignItems = 'center';
    chip.style.justifyContent = 'space-between';
    chip.style.gap = '0px';
    chip.style.minHeight = '30px';
    chip.style.padding = '0 8px';
    chip.style.margin = '0 3px 6px 3px';
    chip.style.fontFamily = 'Poppins';
    chip.style.fontSize = '14px';
    chip.style.fontWeight = '500';
    chip.style.color = '#FFFFFF';
    chip.style.userSelect = 'none';
    chip.style.cursor = 'pointer';
    chip.style.transition =
      'background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.2s ease';

    const textWrapper = document.createElement('span');
    textWrapper.style.display = 'inline-flex';
    textWrapper.style.alignItems = 'center';

    const left = document.createElement('span');
    left.textContent = '{{';
    left.contentEditable = 'false';

    const center = document.createElement('span');
    center.setAttribute('data-chip-text', 'true');
    center.contentEditable = 'true';
    center.textContent = sanitizeVar(initialValue);
    center.style.outline = 'none';
    center.style.userSelect = 'text';
    center.style.minWidth = '3px';
    center.style.textAlign = 'center';
    center.style.fontFamily = 'Poppins';

    const right = document.createElement('span');
    right.textContent = '}}';
    right.contentEditable = 'false';

    textWrapper.append(left, center, right);

    const closeWrapper = document.createElement('span');
    closeWrapper.setAttribute('data-chip-close-wrapper', 'true');
    closeWrapper.contentEditable = 'false';
    closeWrapper.style.width = '18px';
    closeWrapper.style.minWidth = '18px';
    closeWrapper.style.height = '18px';
    closeWrapper.style.marginLeft = '8px';
    closeWrapper.style.display = 'inline-flex';
    closeWrapper.style.alignItems = 'center';
    closeWrapper.style.justifyContent = 'center';
    closeWrapper.style.transition = 'opacity 0.15s ease';
    closeWrapper.style.cursor = 'pointer';
    closeWrapper.style.position = 'relative';
    closeWrapper.style.zIndex = '2';

    const closeIcon = document.createElement('img');
    closeIcon.src = IconCloseRedN;
    closeIcon.alt = 'Eliminar';
    closeIcon.draggable = false;
    closeIcon.contentEditable = 'false';
    closeIcon.style.width = '18px';
    closeIcon.style.height = '18px';
    closeIcon.style.pointerEvents = 'none';

    const clearChip = (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      center.textContent = '';

      refreshChipStyle();
      updateRawMessage();
      focusChipText();
    };

    closeWrapper.addEventListener('click', clearChip);

    closeWrapper.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation();
    });

    //closeWrapper.addEventListener('click', clearChip);

    closeWrapper.appendChild(closeIcon);
    chip.append(textWrapper, closeWrapper);

    const refreshChipStyle = () => {
      const focused = document.activeElement === center;
      const assigned = isAssignedChip(center);

      if (focused && !assigned) {
        applyChipVisualState(chip, center, closeWrapper, 'selected');
      } else {
        applyChipVisualState(chip, center, closeWrapper, 'default');
      }
    };

    const focusChipText = () => {
      const sel = window.getSelection();
      const range = document.createRange();

      range.selectNodeContents(center);

      if (isAssignedChip(center)) {
        range.collapse(false);
      }

      sel?.removeAllRanges();
      sel?.addRange(range);

      center.focus();
    };

    chip.addEventListener('click', () => {
      focusChipText();
    });

    chip.addEventListener('mouseenter', () => {
      applyChipVisualState(chip, center, closeWrapper, 'hover');
    });

    chip.addEventListener('mouseleave', () => {
      refreshChipStyle();
    });

    center.addEventListener('focus', () => {
      applyChipVisualState(chip, center, closeWrapper, 'selected');
    });

    center.addEventListener('blur', () => {
      refreshChipStyle();
      updateRawMessage();
    });

    center.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        ev.preventDefault();
      }
      if (
        ev.key === 'Backspace' &&
        (center.textContent || '').length === 0
      ) {
        ev.preventDefault();
        deleteChip();
      }
    });

    const deleteChip = () => {
      const previous = chip.previousSibling;
      const next = chip.nextSibling;

      chip.remove();

      if (
        previous?.nodeType === Node.TEXT_NODE &&
        previous.textContent === '\u00A0'
      ) {
        previous.remove();
      }

      if (
        next?.nodeType === Node.TEXT_NODE &&
        next.textContent === '\u00A0'
      ) {
        next.remove();
      }

      updateRawMessage();
    };

    center.addEventListener('beforeinput', (ev: any) => {
      const isInsert = ev.inputType?.startsWith('insert');
      const data: string | null = ev.data ?? null;

      if (!isInsert) return;

      const remaining = maxCharactersRef.current - getSerializedLength();

      if (remaining <= 0) {
        ev.preventDefault();
        return;
      }

      if (data) {
        const clean = sanitizeVar(data).slice(0, remaining);

        if (!clean) {
          ev.preventDefault();
          return;
        }

        if (clean !== data) {
          ev.preventDefault();
          document.execCommand('insertText', false, clean);
        }
      }
    });

    center.addEventListener('paste', (ev: ClipboardEvent) => {
      ev.preventDefault();
      ev.stopPropagation();

      const text = ev.clipboardData?.getData('text/plain') || '';
      const remaining = maxCharactersRef.current - getSerializedLength();

      if (remaining <= 0) return;

      const clean = sanitizeVar(text).slice(0, remaining);

      if (clean) {
        document.execCommand('insertText', false, clean);
      }
    });

    center.addEventListener('input', () => {
      const fixed = sanitizeVar(center.textContent || '');

      if (fixed !== (center.textContent || '')) {
        center.textContent = fixed;

        const range = document.createRange();
        const sel = window.getSelection();

        range.selectNodeContents(center);
        range.collapse(false);

        sel?.removeAllRanges();
        sel?.addRange(range);
      }

      if (getSerializedLength() > maxCharactersRef.current) {
        document.execCommand('undo');
      }

      refreshChipStyle();
      updateRawMessage();
    });

    chip.ondrop = (e) => e.preventDefault();

    applyChipVisualState(
      chip,
      center,
      closeWrapper,
      isNew ? 'selected' : 'default'
    );

    return chip;
  }

  function handleInsertTag() {
    if (!editorRef.current) return;

    const chipSerializedLength = `{${VARIABLE_PLACEHOLDER}}`.length + 2;
    const remaining = maxCharactersRef.current - getSerializedLength();

    if (remaining < chipSerializedLength) {
      return;
    }

    const existingChips = editorRef.current.querySelectorAll('[data-chip="true"]');

    if (existingChips.length >= MAX_CHIPS) {
      return;
    }

    const editor = editorRef.current;
    const sel = window.getSelection();
    let range: Range;

    if (
      savedSelection.current &&
      editor.contains(savedSelection.current.startContainer)
    ) {
      range = savedSelection.current;
      sel?.removeAllRanges();
      sel?.addRange(range);
    } else {
      range = document.createRange();
      range.selectNodeContents(editor);
      range.collapse(false);
    }

    const insideChip = getClosestChip(sel?.anchorNode || null, editor);

    if (insideChip) {
      const afterChip = document.createRange();

      afterChip.setStartAfter(insideChip);
      afterChip.collapse(true);

      sel?.removeAllRanges();
      sel?.addRange(afterChip);

      range = afterChip;
    }

    const chip = createChipElement(VARIABLE_PLACEHOLDER, true);
    const center = chip.querySelector('[data-chip-text]') as HTMLElement | null;

    const spaceBefore = document.createTextNode('\u00A0');
    const spaceAfter = document.createTextNode('\u00A0');

    range.deleteContents();
    range.insertNode(spaceAfter);
    range.insertNode(chip);
    range.insertNode(spaceBefore);

    if (center) {
      const caretRange = document.createRange();

      caretRange.selectNodeContents(center);

      sel?.removeAllRanges();
      sel?.addRange(caretRange);

      center.focus();
    }

    updateRawMessage();
  }

  useEffect(() => {
    const handleMouseDown = () => {
      const sel = window.getSelection();

      if (
        sel &&
        sel.rangeCount > 0 &&
        editorRef.current?.contains(sel.anchorNode)
      ) {
        savedSelection.current = sel.getRangeAt(0).cloneRange();
      }
    };

    window.addEventListener('mousedown', handleMouseDown, true);

    return () => window.removeEventListener('mousedown', handleMouseDown, true);
  }, []);

  useEffect(() => {
    if (!editorRef.current) return;
    if (didInitFromInitial.current) return;

    const editor = editorRef.current;
    const msg = initialMessage ?? '';

    editor.innerHTML = '';

    let total = 0;
    let chips = 0;

    const token = /\{\s*([A-Za-z0-9_]+)\s*\}/g;

    let i = 0;
    let match: RegExpExecArray | null;

    const pushText = (text: string) => {
      if (!text) return;

      const remaining = maxCharactersRef.current - total;

      if (remaining <= 0) return;

      const slice = text.slice(0, remaining);

      editor.appendChild(document.createTextNode(slice));
      total += slice.length;
    };

    while ((match = token.exec(msg)) && total < maxCharactersRef.current) {
      pushText(msg.slice(i, match.index));
      i = token.lastIndex;

      const name = match[1] || VARIABLE_PLACEHOLDER;
      const plain = `{${sanitizeVar(name)}}`;
      const remaining = maxCharactersRef.current - total;

      if (chips < MAX_CHIPS && plain.length + 2 <= remaining) {
        editor.appendChild(document.createTextNode('\u00A0'));
        editor.appendChild(createChipElement(name, false));
        editor.appendChild(document.createTextNode('\u00A0'));

        total += plain.length + 2;
        chips++;
      } else {
        pushText(match[0]);
      }
    }

    pushText(msg.slice(i));

    setCharCount(Math.min(total, maxCharactersRef.current));
    updateRawMessage();

    requestAnimationFrame(() => {
      const sel = window.getSelection();

      if (!sel) return;

      sel.removeAllRanges();

      const range = document.createRange();

      range.selectNodeContents(editor);
      range.collapse(false);

      sel.addRange(range);
    });

    didInitFromInitial.current = true;
  }, [initialMessage]);

  useEffect(() => {
    if (!editorRef.current) return;

    truncateEditorToLimit(maxCharactersRef.current);
    updateRawMessage();

  }, [mensajeConcatenado, caracterEspecial]);

  useEffect(() => {
    if (caracterEspecial) return;

    const editor = editorRef.current;
    if (!editor) return;

    Array.from(editor.childNodes).forEach((node) => {

      // Limpiar texto normal
      if (node.nodeType === Node.TEXT_NODE) {
        node.textContent = sanitizeEditor(node.textContent || '');
        return;
      }

      // No modificar los chips de variables
      if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node as HTMLElement;

        if (element.getAttribute('data-chip') === 'true') {
          return;
        }

        element.textContent = sanitizeEditor(element.textContent || '');
      }
    });

    updateRawMessage();

  }, [caracterEspecial]);
  return (
    <Box>
      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <Buttonicon
          text="Añadir variable"
          width="202px"
          onClick={handleInsertTag}
          disabled={chipsCount >= MAX_CHIPS}
        />
      </Box>

      <Box sx={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'stretch',
        padding: '8px 12px 16px 12px',
        width: '100%',
        border: '1px solid #9B9295',
        minHeight: '180px',
        borderRadius: '6px', gap: '2px'
      }}>
        <Box
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onBlur={updateRawMessage}
          onKeyUp={() => {
            const sel = window.getSelection();

            if (sel && sel.rangeCount > 0) {
              savedSelection.current = sel.getRangeAt(0).cloneRange();
            }
          }}
          onMouseUp={() => {
            const sel = window.getSelection();

            if (sel && sel.rangeCount > 0) {
              savedSelection.current = sel.getRangeAt(0).cloneRange();
            }
          }}
          onKeyDown={(e) => {
            setPasteExceededLimit(false);
            const controlKeys = new Set([
              'Backspace',
              'Delete',
              'ArrowLeft',
              'ArrowRight',
              'ArrowUp',
              'ArrowDown',
              'Home',
              'End',
              'Tab',
              'Escape',
              'Enter',
            ]);

            if (
              controlKeys.has(e.key) ||
              e.ctrlKey ||
              e.metaKey ||
              e.altKey
            ) {
              return;
            }

            if (e.key.length === 1) {
              const candidate = e.key;

              if (!allowedEditorRegex.test(candidate)) {
                e.preventDefault();
                return;
              }
            }

            const remaining = maxCharactersRef.current - getSerializedLength();

            if (remaining <= 0) {
              e.preventDefault();
            }
          }}
          onBeforeInput={(e) => {
            const nativeEvent = (e as any).nativeEvent;
            const isInsert = nativeEvent?.inputType?.startsWith('insert');
            const data: string | null = nativeEvent?.data ?? null;

            if (!isInsert) return;

            const remaining = maxCharactersRef.current - getSerializedLength();

            if (remaining <= 0) {
              e.preventDefault();
              return;
            }

            if (data !== null) {
              if (!allowedEditorRegex.test(data)) {
                e.preventDefault();

                const clean = sanitizeEditor(data).slice(0, remaining);

                if (clean) {
                  document.execCommand('insertText', false, clean);
                }

                return;
              }

              if (data.length > remaining) {
                e.preventDefault();
                document.execCommand('insertText', false, data.slice(0, remaining));
              }
            }
          }}
          onPaste={(e) => {
            e.preventDefault();

            const text = e.clipboardData.getData('text/plain') || '';
            const remaining = maxCharactersRef.current - getSerializedLength();

            if (remaining <= 0) {
              setPasteExceededLimit(text.length > 0);
              return;
            }

            const clean = sanitizeEditor(text);

            // Detectar si el texto pegado supera el espacio disponible.
            setPasteExceededLimit(clean.length > remaining);

            const truncatedText = clean.slice(0, remaining);

            if (truncatedText) {
              document.execCommand('insertText', false, truncatedText);
            }
          }}
          onInput={() => {
            if (getSerializedLength() > maxCharactersRef.current) {
              document.execCommand('undo');
            }

            updateRawMessage();
          }}
          sx={{
            direction: 'ltr',
            unicodeBidi: 'plaintext',
            position: 'relative',
            display: 'block',
            minHeight: '170px',
            fontFamily: 'Poppins',
            fontSize: '14px',
            width: '500px',
            lineHeight: 'normal',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            outline: 'none',
            maxHeight: '200px',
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
        {!caracterEspecial ? (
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
                  backgroundColor: "transparent",
                  padding: 0,

                },
              },
            }}
          >
            <img
              src={charCount >= maxCharactersRef.current ? redInfoIconOne : infoicon}
              alt={charCount >= maxCharactersRef.current ? "error" : "info"}
              style={{ width: 24, height: 24 }}
            />

          </Tooltip>
        ) : (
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
              src={charCount >= maxCharactersRef.current ? redInfoIconOne : infoicon}
              alt={charCount >= maxCharactersRef.current ? "error" : "info"}
              style={{ width: 24, height: 24 }}
            />

          </Tooltip>
        )}
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '3px', justifyContent: 'space-between', width: '100%', flexWrap: 'nowrap' }}>
          <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '3px', mt: 1 }}>
            <Typography
              variant="caption"
              sx={{
                fontFamily: 'Poppins',
                color: charCount >= maxCharactersRef.current ? '#8F4D63' : charCount > 0 ? '#8F4D63' : '#9E9E9E',
              }}
            >
              {charCount}/{maxCharactersRef.current}
            </Typography>

            {!mensajeConcatenado && charCount === 0 && (
              <Typography
                variant="caption"
                sx={{
                  fontFamily: 'Poppins',
                  color: '#9E9E9E',
                }}
              >
                caracteres para que el mensaje se realice en un sólo envío.
              </Typography>
            )}

            {!mensajeConcatenado && charCount >= maxCharactersRef.current && (
              <Box sx={{ display: 'flex', padding: '4px 8px', alignItems: 'center', borderRadius: '4px', backgroundColor: '#F2E9EC', ml: 1 }}>
                <Typography variant="caption" sx={{ fontFamily: 'Poppins', color: '#60293C', fontSize: '10px', fontWeight: 500, lineHeight: 'normal' }}>
                  Se alcanzó el límite de caracteres, active concatenación.
                </Typography>
              </Box>)}

            {mensajeConcatenado &&
              charCount >= maxCharactersRef.current &&
              !pasteExceededLimit && (
                <Box sx={{ display: 'flex', padding: '4px 8px', alignItems: 'center', borderRadius: '4px', backgroundColor: '#F2E9EC', ml: 1 }}>
                  <Typography variant="caption" sx={{ fontFamily: 'Poppins', color: '#60293C', fontSize: '10px', fontWeight: 500, lineHeight: 'normal' }}>
                    Límite de caracteres excedido.
                  </Typography>
                </Box>
              )}

            {charCount >= maxCharactersRef.current - 30 &&
              charCount < maxCharactersRef.current &&
              !pasteExceededLimit && (
                <Box sx={{ display: 'flex', padding: '4px 8px', alignItems: 'center', borderRadius: '4px', backgroundColor: '#F2E9EC', ml: 0.5 }}>
                  <Typography variant="caption" sx={{ fontFamily: 'Poppins', color: '#60293C', fontSize: '10px', fontWeight: 500, lineHeight: 'normal', whiteSpace: 'pre-line' }}>
                    Límite de caracteres próximo. Acorta el texto para
                    asegurar que las variables se carguen correctamente.
                  </Typography>
                </Box>)}
          </Box>

          {mensajeConcatenado && (
            <Typography sx={{
              fontFamily: 'Poppins', fontSize: '12px', fontWeight: 400, lineHeight: 'normal', textAlign: 'right', whiteSpace: 'nowrap',
              color: charCount >= maxCharactersRef.current ? '#8F4D63' : charCount > 0 ? '#8F4D63' : '#9E9E9E',
            }}>
              Mensajes concatenados: {
                Math.min(
                  Math.ceil(charCount / (caracterEspecial ? 67 : 153)),
                  3
                )
              }/3
            </Typography>
          )}
        </Box>

        {(mensajeConcatenado || caracterEspecial) && pasteExceededLimit && (
          <Box sx={{ display: 'flex', padding: '4px 8px', alignItems: 'center', borderRadius: '4px', backgroundColor: '#F2E9EC' }}>
            <Typography variant="caption" sx={{ fontFamily: 'Poppins', color: '#60293C', fontSize: '10px', fontWeight: 500, lineHeight: 'normal' }}>
              Límite de caracteres excedido. El texto pegado fue truncado.
            </Typography>
          </Box>)}

      </Box>
    </Box>
  );
};

export default DynamicMessageEditor;