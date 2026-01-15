const capslock = (e: KeyboardEvent): boolean => {
    return e.getModifierState("CapsLock");
}

export default capslock;